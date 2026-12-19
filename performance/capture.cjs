// Diagnostic sampling only. Patch the browser response in memory on a loopback server.
const {chromium}=require('@playwright/test');
const {spawn,execFileSync}=require('node:child_process');
const fs=require('node:fs');
const os=require('node:os');
const {summarize}=require('./metrics.cjs');
const repo=process.env.PORTFOLIO_DIR || '../portfolio-3d';
const git=(cwd,...args)=>execFileSync('git',args,{cwd,encoding:'utf8'}).trim();
const duration=Number(process.env.SAMPLE_SECONDS || 60);
const port='0';
const preset=process.env.QUALITY_MODE || 'detail';
if (!['detail','fluid'].includes(preset)) throw Error('QUALITY_MODE debe ser detail o fluid');
async function capture(){
  if(!Number.isInteger(duration)||duration<6||duration>3600)throw Error('SAMPLE_SECONDS entre 6 y 3600');
  if(git(repo,'status','--porcelain','--','dist'))throw Error('Hay cambios en dist');
  const site=git(repo,'rev-parse','HEAD:dist');
  const server=spawn(process.execPath,['scripts/serve-local.mjs',port],{cwd:repo,stdio:['ignore','pipe','inherit']});
  let browser;
  try{
    const base=await new Promise((ok,fail)=>{
      server.stdout.once('data',d=>ok(d.toString().trim().split(' ').pop()));
      server.once('exit',()=>fail(Error('Servidor local no disponible')));
    });
    const viewport={width:Number(process.env.WIDTH||1280),height:Number(process.env.HEIGHT||720)};
    if(!Object.values(viewport).every(v=>Number.isInteger(v)&&v>0))throw Error('Viewport no válido');
    browser=await chromium.launch({channel:'chrome',headless:!process.env.HEADED});
    const page=await browser.newPage({viewport,deviceScaleFactor:1,locale:'es-ES'});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.name));
    await page.route('**/app.js',async route=>{
      const response=await route.fetch();
      const raw=await response.text();
      const marker='renderer.render(scene,camera);';
      if(raw.split(marker).length!==2)throw Error('Revisar el punto de instrumentación');
      const body=raw.replace(marker,marker+`
        window.__frames.push([performance.now(),renderer.info?.render?.calls ?? null,
          effectiveQuality,performance.memory?.usedJSHeapSize ?? null,document.hidden]);
        window.__backend=renderer.software?'software':'webgl2';
      `).replaceAll('modelRevision++;','modelRevision++;window.__ready.push([performance.now(),modelRevision]);');
      await route.fulfill({response,body});
    });
    await page.addInitScript(()=>{
      performance.setResourceTimingBufferSize(1000);
      window.__frames=[];window.__ready=[];window.__hidden=0;
      document.addEventListener('visibilitychange',()=>{if(document.hidden)window.__hidden++});
      document.addEventListener('click',e=>{
        if(e.target.closest('#entry-realm'))window.__start=performance.now();
        if(e.target.closest('#controls-confirm'))window.__play=performance.now();
      },true);
    });
    await page.goto(base);
    await page.click('#entry-realm');
    await page.locator('#controls-dialog[open]').waitFor({timeout:60000});
    const controls=await page.evaluate(()=>performance.now()-window.__start);
    await page.click('[data-layout=pc]');
    await page.uncheck('#music-enabled');
    await page.selectOption('#quality-choice',preset);
    await page.click('#controls-confirm');
    await page.click('#theme-action');
    await page.locator('#theme-action[aria-pressed=true]').waitFor();
    const response=await page.evaluate(()=>performance.now()-window.__play);
    await page.click('#theme-action');
    await page.click('#mount-action');
    await page.locator('#mount-action[aria-pressed=true]').waitFor();
    // Fixed scene and orbit. Separate warm-up, then compare equivalent windows.
    const data=await page.evaluate(async seconds=>{
      const sleep=ms=>new Promise(r=>setTimeout(r,ms));
      await sleep(3000);
      const start=performance.now();
      await sleep(seconds*1000);
      return {backend:window.__backend,hidden:window.__hidden,
        samples:window.__frames.filter(a=>a[0]>=start),
        modelChanges:window.__ready.map(([ms])=>Math.round(ms-window.__start)),
        resources:performance.getEntriesByType('resource').filter(r=>r.name.includes('/models/'))
          .map(r=>[new URL(r.name).pathname,Math.round(r.duration),Math.round(r.responseEnd-window.__start)]),
        buffer:[document.querySelector('#scene').width,document.querySelector('#scene').height]};
    },duration);
    if(data.hidden||data.samples.length<3||errors.length)throw Error('Muestra incompleta, oculta o con errores de página');
    if(git(repo,'rev-parse','HEAD:dist')!==site||git(repo,'status','--porcelain','--','dist'))throw Error('Cambió el sitio');
    if(data.samples.some(row=>row[2]!==preset))throw Error('El modo aplicado no coincide con la muestra');
    const meta={preset,time:new Date().toISOString(),os:os.platform(),arch:os.arch(),cpu:os.cpus()[0].model,
      ramGiB:Math.round(os.totalmem()/2**30),chrome:browser.version(),headless:!process.env.HEADED,viewport,
      seconds:duration,siteTree:site,siteCommit:git(repo,'rev-parse','HEAD'),qa:git('.','rev-parse','HEAD'),
      captureSource:git('.','hash-object','performance/capture.cjs'),controlsMs:Math.round(controls),responseMs:Math.round(response)};
    const {samples,...rest}=data;
    const summary={...meta,...rest,...summarize(samples)};
    const out=process.env.PERF_OUT||'qa-evidence/performance';
    fs.mkdirSync(out,{recursive:true});
    const stem=out+'/'+site.slice(0,10)+'-'+Date.now();
    fs.writeFileSync(stem+'.json',JSON.stringify({summary,samples}));
    console.log(stem,JSON.stringify(summary));
  }finally{server.kill();await browser?.close()}
}
capture().catch(error=>{console.error(error);process.exitCode=1});
