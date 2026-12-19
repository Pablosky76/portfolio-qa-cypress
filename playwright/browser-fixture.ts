import {test as base} from '@playwright/test';
import {mkdir, mkdtemp, rm} from 'node:fs/promises';
import {release, tmpdir} from 'node:os';
import {join} from 'node:path';

// Firefox 153 looks up shared application data even with a temporary -profile.
// Keep the workaround local to the Firefox worker on macOS 27 and newer.
// https://github.com/microsoft/playwright/issues/42768
export const test = base.extend({
  launchOptions: [async ({browserName, launchOptions}, use) => {
    if (browserName !== 'firefox' || process.platform !== 'darwin' || parseInt(release(), 10) < 27) {
      return use(launchOptions);
    }
    const home = await mkdtemp(join(tmpdir(), 'pw-qa-firefox-'));
    try {
      await mkdir(join(home, 'Library', 'Application Support'), {recursive:true});
      await mkdir(join(home, 'Library', 'Caches'), {recursive:true});
      await use({
        ...launchOptions,
        env: {
          ...(launchOptions.env ?? process.env),
          HOME: home,
          CFFIXED_USER_HOME: home,
        },
      });
    } finally {
      await rm(home, {recursive:true, force:true});
    }
  }, {scope:'worker'}],
});
