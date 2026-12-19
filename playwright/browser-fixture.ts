import {test as base} from '@playwright/test';
import {release} from 'node:os';
import {withFirefoxHome} from './firefox-home';

// Firefox 153 looks up shared application data even with a temporary -profile.
// Keep the workaround local to the Firefox worker on macOS 27 and newer.
// https://github.com/microsoft/playwright/issues/42768
export const test = base.extend({
  launchOptions: [async ({browserName, launchOptions}, use) => {
    if (browserName !== 'firefox' || process.platform !== 'darwin' || parseInt(release(), 10) < 27) {
      return use(launchOptions);
    }
    await withFirefoxHome(async home => {
      await use({
        ...launchOptions,
        env: {
          ...(launchOptions.env ?? process.env),
          HOME: home,
          CFFIXED_USER_HOME: home,
        },
      });
    });
  }, {scope:'worker'}],
});
