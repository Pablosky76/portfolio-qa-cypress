import {expect} from '@playwright/test';
import {test} from './browser-fixture';

test.describe('Ruta profesional sin JavaScript',()=>{
  test.use({javaScriptEnabled:false, viewport:{width:390,height:844}});
  test('el navegador puede consultar competencias y pedir el PDF sin inicializar la escena',async ({page})=>{
    const modules:string[]=[];
    page.on('request',req=>{if(/\/(app\.js|models\/)/.test(req.url())) modules.push(req.url());});
    await page.goto('/');
    const cv=page.locator('.cover-cv');
    await expect(cv).toBeVisible();
    for (const [width,height] of [[390,844],[320,568],[844,390],[568,320],[390,844]]) {
      await page.setViewportSize({width,height});
      // A promise created in a JS-disabled Firefox document can never settle.
      // Poll from the runner and return only synchronous values from the page.
      await expect.poll(()=>page.evaluate(()=>{
        void document.documentElement.offsetWidth;
        return document.fonts.status;
      })).toBe('loaded');
      await expect(cv).toBeInViewport({ratio:1});
      await expect(page.locator('#entry-profile')).toBeInViewport({ratio:1});
      if (width === 320) await expect(page.locator('#qa-entry-link')).toBeInViewport({ratio:1});
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
    const href=await cv.getAttribute('href');
    if(!href) throw Error('Falta el destino del CV');
    const pdf=await page.request.get(new URL(href,page.url()).href);
    expect(pdf.ok()).toBeTruthy();
    expect((await pdf.body()).subarray(0,5).toString()).toBe('%PDF-');
    await page.locator('.cover-skills').click();
    await expect(page).toHaveURL(/\/perfil(?:\.html)?#skills$/);
    await expect(page.locator('#skills')).toContainText('Cypress');
    expect(modules).toEqual([]);
  });
});

test('una visita del salón sobrevive a un fallo de módulo y a un reinicio del documento',async ({page})=>{
  // Two independent cold 3D starts, including an intentional module failure.
  test.setTimeout(120_000);
  const key='pablo-realm-visit-v1';
  const original=JSON.stringify({version:1,inside:true,x:1,z:4,discovered:['skills']});
  const stored=()=>page.evaluate(k=>localStorage.getItem(k),key);
  const resume=async()=>{
    await page.getByRole('button',{name:'Continuar partida',exact:true}).click();
    await expect(page.locator('#controls-dialog')).toBeVisible({timeout:25_000});
    await page.locator('#music-enabled').uncheck();
  };

  await test.step('Conservar la visita cuando falla el módulo del salón', async()=>{
    await page.goto('/');
    await page.evaluate(({key,original})=>{
      localStorage.setItem('pablo-save-enabled-v1','yes');
      localStorage.setItem(key,original);
    },{key,original});
    let failures=0;
    await page.route('**/archive-decor.js',route=>{failures++;return route.abort()});
    await page.reload();
    await resume();
    expect(failures).toBeGreaterThan(0);
    await expect(page.locator('#storage-status')).toContainText('Tu partida se conserva');
    await page.locator('#controls-confirm').click();
    await expect(page.locator('#controls-dialog')).not.toBeVisible();
    await expect(page.locator('body')).not.toHaveClass(/\binside\b/);
    await page.goto('/perfil.html');
    expect(await stored()).toBe(original);
    await page.unroute('**/archive-decor.js');
  },{timeout:55_000});

  await test.step('Recuperar el salón en un documento nuevo y guardar la noche', async()=>{
    await page.goto('/');
    await resume();
    await page.locator('#controls-confirm').click();
    await expect(page.locator('body')).toHaveClass(/\binside\b/);
    await page.locator('#theme-action').click();
    const recovered=JSON.parse((await stored())!);
    expect(recovered).toMatchObject({inside:true,x:1,z:4,discovered:['skills'],night:true});
  },{timeout:45_000});

  await test.step('Comprobar la salida tanto en pantalla como en el guardado', async()=>{
    // The castle is a scene, not a document navigation. Require the original
    // document to survive the real click and verify its observable changes.
    const url = page.url();
    const documentStart = await page.evaluate(()=>performance.timeOrigin);
    const start = Date.now();
    await page.locator('#leave').click({timeout:20_000, noWaitAfter:true});
    const clicked = Date.now();
    // Read DOM and storage in the same frame so a busy renderer cannot split the observations.
    await expect.poll(()=>page.evaluate(k=>({
      url: location.href, documentStart: performance.timeOrigin,
      inside: document.body.classList.contains('inside'),
      exitHidden: document.querySelector<HTMLElement>('#leave')?.hidden,
      location: document.querySelector('#location-name')?.textContent,
      savedInside: JSON.parse(localStorage.getItem(k) ?? 'null')?.inside,
    }),key),{timeout:5_000}).toEqual({
      url, documentStart, inside:false, exitHidden:true, location:'Distrito del Archivo', savedInside:false,
    });
    console.log('Salida del castillo (ms)', {click:clicked-start, state:Date.now()-clicked});
  },{timeout:30_000});
});
