import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

export type MobilePlatform = 'android' | 'ios';

const rawPlatform = (process.env.PLATFORM ?? 'android').toLowerCase();
if (rawPlatform !== 'android' && rawPlatform !== 'ios') {
  throw new Error(`Invalid PLATFORM value "${rawPlatform}". Expected "android" or "ios".`);
}

export const MOBILE_ENV = {
  platform: rawPlatform as MobilePlatform,
  appiumHost: process.env.APPIUM_HOST ?? '127.0.0.1',
  appiumPort: Number.parseInt(process.env.APPIUM_PORT ?? '4723', 10),
  appiumPath: process.env.APPIUM_PATH ?? '/',
  startAppiumService: process.env.START_APPIUM_SERVICE === 'true',
  credentials: {
    username: process.env.MOBILE_USERNAME ?? 'standard_user',
    password: process.env.MOBILE_PASSWORD ?? 'secret_sauce',
  },
  android: {
    deviceName: process.env.ANDROID_DEVICE_NAME ?? 'Android Emulator',
    platformVersion: process.env.ANDROID_PLATFORM_VERSION ?? '14.0',
    appPath: path.resolve(
      __dirname,
      '..',
      process.env.ANDROID_APP_PATH ?? './apps/Android.SauceLabs.Mobile.Sample.app.2.7.1.apk'
    ),
    appPackage: process.env.ANDROID_APP_PACKAGE ?? 'com.swaglabsmobileapp',
    appActivity: process.env.ANDROID_APP_ACTIVITY ?? 'com.swaglabsmobileapp.SplashActivity',
  },
  ios: {
    deviceName: process.env.IOS_DEVICE_NAME ?? 'iPhone 15',
    platformVersion: process.env.IOS_PLATFORM_VERSION ?? '17.5',
    appPath: path.resolve(
      __dirname,
      '..',
      process.env.IOS_APP_PATH ?? './apps/iOS.Simulator.SauceLabs.Mobile.Sample.app.2.7.1.app'
    ),
    bundleId: process.env.IOS_BUNDLE_ID ?? 'com.saucelabs.SwagLabsMobileApp',
  },
} as const;
