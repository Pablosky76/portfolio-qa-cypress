// Run a QA stage against one immutable dist tree. No remote URL or access token needed.
const fs=require('node:fs');
const {spawn,execFileSync}=require('node:child_process');
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const {fingerprint}=require('./site-fingerprint.cjs');
const {inventory,reconcile}=require('./inventory.cjs');
const repo=process.env.PORTFOLIO_DIR || '../portfolio-3d';
const git=(cwd,...args)=>execFileSync('git',args,{cwd,encoding:'utf8'}).trim();
const hash=b=>createHash('sha256').update(b).digest('hex');
const stages={smoke:'test:smoke',full:'test:regresion',browsers:'test:pw',visual:'test:visual',
  chromium:'test:pw:chromium',firefox:'test:pw:firefox',webkit:'test:pw:webkit'};

async function verify(base,ref,phase,meta){
  assert.equal(git(repo,'rev-parse',ref+':dist'),git(repo,'rev-parse','HEAD:dist'),'Cambió el árbol dist');
  assert.equal(git(repo,'status','--porcelain','--','dist'),'','dist tiene cambios sin confirmar');
  const files=git(repo,'ls-tree','-r','--name-only',ref,'dist').split('\n');
  const resources=[];
  for(const file of files){
    const path=file==='dist/index.html'?'/':file.slice(4);
    const expected=hash(fs.readFileSync(repo+'/'+file));
    const route=path.replace(/\.html$/, '');
    const res=await fetch(new URL(route,base),{cache:'no-store',redirect:'error',signal:AbortSignal.timeout(20000)});
    assert.equal(res.status,200,path);
    const sha256=hash(Buffer.from(await res.arrayBuffer()));
    assert.equal(sha256,expected,path);
    resources.push({path,sha256});
  }
  const value=fingerprint(resources);
  fs.writeFileSync('qa-evidence/site-'+phase+'.json',JSON.stringify({...meta,fingerprint:value,resources},null,2));
  return value;
}

async function main(stage){
  assert.ok(Object.hasOwn(stages,stage),'Etapas válidas: '+Object.keys(stages).join(', '));
  if(stage==='visual') assert.equal(process.platform,'darwin','Baselines aprobadas solo para macOS');
  const ref=process.env.SITE_COMMIT || git(repo,'rev-parse','HEAD');
  assert.match(ref,/^[0-9a-f]{40}$/);
  assert.equal(git('.','status','--porcelain','--','cypress','playwright','scripts','playwright.config.ts','package.json','package-lock.json'),'','Cambios locales en QA');
  const meta={stage,qa:git('.','rev-parse','HEAD'),site:ref,tree:git(repo,'rev-parse',ref+':dist'),
    runner:git(repo,'rev-parse','HEAD'),platform:process.platform,arch:process.arch,node:process.version,
    started:new Date().toISOString(),run:process.env.GITHUB_RUN_ID,attempt:process.env.GITHUB_RUN_ATTEMPT};
  if(stage==='full'||stage==='smoke'){
    const chrome=process.env.CHROME_BIN || (process.platform==='darwin'?
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome':'google-chrome');
    meta.chrome=execFileSync(chrome,['--version'],{encoding:'utf8'}).trim();
  }
  fs.mkdirSync('qa-evidence',{recursive:true});
  const server=spawn(process.execPath,['scripts/serve-local.mjs','0'],{cwd:repo,stdio:['ignore','pipe','inherit']});
  try{
    const base=await new Promise((ok,fail)=>{
      server.stdout.once('data',d=>ok(d.toString().trim().split(' ').pop()));
      server.once('exit',()=>fail(Error('No arrancó el servidor')));
    });
    const before=await verify(base,ref,'before',meta);
    if(process.env.GITHUB_OUTPUT)fs.appendFileSync(process.env.GITHUB_OUTPUT,'fingerprint='+before+'\n');
    if(process.env.EXPECTED_SITE_FINGERPRINT)assert.equal(before,process.env.EXPECTED_SITE_FINGERPRINT);
    console.log(JSON.stringify({...meta,fingerprint:before}));
    const report='cypress/reports/html/index.json';
    const cy=stage==='full'||stage==='smoke';
    if(cy)fs.rmSync(report,{force:true});
    else fs.rmSync('qa-evidence/pw.json',{force:true});
    let code;
    try{
      code=await new Promise((ok,fail)=>{
        const child=spawn('npm',['run',stages[stage]],{stdio:'inherit',
          env:{...process.env,CYPRESS_BASE_URL:base}});
        child.once('error',fail);
        child.once('exit',ok);
      });
    }finally{
      assert.equal(await verify(base,ref,'after',meta),before,'La versión cambió durante la prueba');
    }
    if(cy){
      const rows=inventory().filter(r=>stage==='full'||r.smoke);
      const results=reconcile(rows,[JSON.parse(fs.readFileSync(report))]);
      fs.writeFileSync('qa-evidence/results.json',JSON.stringify(results,null,2));
      assert.ok(results.every(t=>t.state==='passed'),'Hay casos fallidos, omitidos o ausentes');
    }else{
      const report=JSON.parse(fs.readFileSync('qa-evidence/pw.json'));
      const expected = stage==='visual' || stage==='browsers' ? 6 : 2;
      assert.equal(report.stats.expected,expected,'Revisar el total aprobado de Playwright en '+stage);
      assert.ok(!report.stats.skipped && !report.stats.flaky && !report.stats.unexpected);
    }
    assert.equal(code,0,'El proceso no terminó correctamente');
  }finally{server.kill()}
}
if(require.main===module)main(process.argv[2]).catch(e=>{console.error(e);process.exitCode=1});
