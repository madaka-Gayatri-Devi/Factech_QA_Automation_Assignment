import type { Capabilities } from '@wdio/types';
import { MOBILE_ENV } from './env.config';

/**
 * Android capabilities configured for Appium UiAutomator2 driver.
 * Values are driven by environment variables (see .env.example).
 */
export const androidCapabilities: Capabilities.RequestedStandaloneCapabilities = {
  platformName: 'Android',
  'appium:automationName': 'UiAutomator2',
  'appium:deviceName': MOBILE_ENV.android.deviceName,
  'appium:platformVersion': MOBILE_ENV.android.platformVersion,
  'appium:app': MOBILE_ENV.android.appPath,
  'appium:appPackage': MOBILE_ENV.android.appPackage,
  'appium:appActivity': MOBILE_ENV.android.appActivity,
  'appium:autoGrantPermissions': true,
  'appium:noReset': false,
  'appium:fullReset': false,
  'appium:newCommandTimeout': 120,
};
