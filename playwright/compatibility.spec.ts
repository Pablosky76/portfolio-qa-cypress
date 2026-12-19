import {test, expect} from '@playwright/test';

test.describe('Ruta profesional sin JavaScript',()=>{
  test.use({javaScriptEnabled:false, viewport:{width:390,height:844}});
  test('el navegador puede consultar competencias y pedir el PDF sin inicializar la escena',async ({page})=>{
    const modules:string[]=[];
    page.on('request',req=>{if(/\/(app\.js|models\/)/.test(req.url())) modules.push(req.url());});
    await page.goto('/');
    const cv=page.locator('.cover-cv');
    await expect(cv).toBeVisible();
    for (const [width,height] of [[390,844],[844,390],[568,320],[390,844]]) {
      await page.setViewportSize({width,height});
      await page.evaluate(()=>document.fonts.ready.then(()=>true));
      await expect(cv).toBeInViewport({ratio:1});
      await expect(page.locator('#entry-profile')).toBeInViewport({ratio:1});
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
  const key='pablo-realm-visit-v1';
  const original=JSON.stringify({version:1,inside:true,x:1,z:4,discovered:['skills']});
  await page.goto('/');
  await page.evaluate(({key,original})=>{
    localStorage.setItem('pablo-save-enabled-v1','yes');
    localStorage.setItem(key,original);
  },{key,original});
  let failures=0;
  await page.route('**/archive-decor.js',route=>{failures++;return route.abort()});
  const resume=async()=>{
    await page.reload();
    await page.getByRole('button',{name:'Continuar partida',exact:true}).click();
    await expect(page.locator('#controls-dialog')).toBeVisible({timeout:25_000});
    await page.locator('#music-enabled').uncheck();
  };
  await resume();
  expect(failures).toBeGreaterThan(0);
  await expect(page.locator('#storage-status')).toContainText('Tu partida se conserva');
  await page.locator('#controls-confirm').click();
  await expect(page.locator('body')).not.toHaveClass(/\binside\b/);
  await page.goto('/perfil.html');
  const stored=()=>page.evaluate(k=>localStorage.getItem(k),key);
  expect(await stored()).toBe(original);
  await page.unroute('**/archive-decor.js');
  await page.goto('/');
  await resume();
  await page.locator('#controls-confirm').click();
  await expect(page.locator('body')).toHaveClass(/\binside\b/);
  await page.locator('#theme-action').click();
  const recovered=JSON.parse((await stored())!);
  expect(recovered).toMatchObject({inside:true,x:1,z:4,discovered:['skills'],night:true});
  await page.locator('#leave').click();
  await expect(page.locator('body')).not.toHaveClass(/\binside\b/);
  expect(JSON.parse((await stored())!).inside).toBe(false);
});
