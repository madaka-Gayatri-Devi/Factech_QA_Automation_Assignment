import { MOBILE_ENV } from './config/env.config';
import { androidCapabilities } from './config/android.capabilities';
import { iosCapabilities } from './config/ios.capabilities';

const activeCapabilities =
  MOBILE_ENV.platform === 'ios' ? iosCapabilities : androidCapabilities;

export const config: WebdriverIO.Config = {
  runner: 'local',
  tsConfigPath: './tsconfig.json',
  specs: ['./tests/**/*.spec.ts'],
  maxInstances: 1,
  hostname: MOBILE_ENV.appiumHost,
  port: MOBILE_ENV.appiumPort,
  path: MOBILE_ENV.appiumPath,
  capabilities: [activeCapabilities],
  logLevel: 'info',
  bail: 0,
  waitforTimeout: 15_000,
  connectionRetryTimeout: 120_000,
  connectionRetryCount: 2,
  services: MOBILE_ENV.startAppiumService
    ? [
        [
          'appium',
          {
            args: {
              address: MOBILE_ENV.appiumHost,
              port: MOBILE_ENV.appiumPort,
              basePath: MOBILE_ENV.appiumPath,
            },
          },
        ],
      ]
    : [],
  framework: 'mocha',
  reporters: ['spec'],
  mochaOpts: {
    ui: 'bdd',
    timeout: 60_000,
  },
  afterTest: async function (test, _context, { passed }) {
    if (!passed) {
      const safeName = test.title.replace(/[^a-zA-Z0-9_-]/g, '_');
      await browser.saveScreenshot(`./screenshots/${MOBILE_ENV.platform}_${safeName}.png`);
    }
  },
};
