import {test,expect} from '@playwright/test';
import regions from './regions.json';

for(const [id,path,width,height,selector] of regions as [string,string,number,number,string][]){
  test(id+' · '+selector+' a '+width+' px',async({page})=>{
    await page.setViewportSize({width,height});
    await page.goto(path);
    await page.evaluate(()=>document.fonts.ready.then(()=>true));
    const region=page.locator(selector);
    await expect(region).toBeVisible();
    await expect(region).toHaveScreenshot(id+'.png',{
      animations:'disabled',caret:'hide',scale:'css',threshold:.12,maxDiffPixels:8,
    });
  });
}
