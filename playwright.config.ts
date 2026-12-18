import {defineConfig} from '@playwright/test';

const baseURL = process.env.CYPRESS_BASE_URL ?? 'http://127.0.0.1:8766';
const functional = (['chromium','firefox','webkit'] as const).map(browserName => ({
  name:browserName, testMatch:'**/compatibility.spec.ts', use:{browserName},
}));
export default defineConfig({
  testDir:'./playwright', forbidOnly:true, retries:0, workers:1,
  timeout:60_000, updateSnapshots:'none', outputDir:'qa-evidence/pw-results',
  snapshotPathTemplate:'{testDir}/baseline/{platform}-{projectName}/{arg}{ext}',
  reporter:[['line'],['json',{outputFile:'qa-evidence/pw.json'}]],
  use:{baseURL, locale:'es-ES',timezoneId:'Europe/Madrid',colorScheme:'light',
    contextOptions:{reducedMotion:'reduce'}, deviceScaleFactor:1, screenshot:'only-on-failure', trace:'off'},
  projects:[...functional, {name:'visual',testMatch:'**/visual.spec.ts',use:{browserName:'chromium'}}],
});
