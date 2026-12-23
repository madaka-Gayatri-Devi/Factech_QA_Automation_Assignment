import type { Capabilities } from '@wdio/types';
import { MOBILE_ENV } from './env.config';

/**
 * iOS capabilities configured for Appium XCUITest driver.
 * Requires macOS with Xcode and an iOS Simulator or provisioned physical device.
 */
export const iosCapabilities: Capabilities.RequestedStandaloneCapabilities = {
  platformName: 'iOS',
  'appium:automationName': 'XCUITest',
  'appium:deviceName': MOBILE_ENV.ios.deviceName,
  'appium:platformVersion': MOBILE_ENV.ios.platformVersion,
  'appium:app': MOBILE_ENV.ios.appPath,
  'appium:bundleId': MOBILE_ENV.ios.bundleId,
  'appium:autoAcceptAlerts': true,
  'appium:noReset': false,
  'appium:newCommandTimeout': 120,
};
