import { LoginPage } from '../pages/LoginPage';
import { MOBILE_ENV } from '../config/env.config';
import { resetAppState } from '../utils/mobileHelpers';

describe('App Launch', () => {
  const loginPage = new LoginPage();

  beforeEach(async () => {
    const appId =
      MOBILE_ENV.platform === 'ios'
        ? MOBILE_ENV.ios.bundleId
        : MOBILE_ENV.android.appPackage;
    await resetAppState(appId);
  });

  it('[MOB-001] should launch the application and display the login screen', async () => {
    await loginPage.waitForScreen();

    await expect(loginPage.usernameInput).toBeDisplayed();
    await expect(loginPage.passwordInput).toBeDisplayed();
    await expect(loginPage.loginButton).toBeDisplayed();
  });
});
