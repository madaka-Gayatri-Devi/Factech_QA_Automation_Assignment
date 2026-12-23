import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { MOBILE_ENV } from '../config/env.config';
import { MOBILE_CREDENTIALS, MOBILE_EXPECTED_MESSAGES } from '../test-data/mobileTestData';
import { resetAppState } from '../utils/mobileHelpers';

describe('Mobile Login Flow', () => {
  const loginPage = new LoginPage();
  const productsPage = new ProductsPage();

  beforeEach(async () => {
    const appId =
      MOBILE_ENV.platform === 'ios'
        ? MOBILE_ENV.ios.bundleId
        : MOBILE_ENV.android.appPackage;
    await resetAppState(appId);
    await loginPage.waitForScreen();
  });

  it('[MOB-002] should login with valid credentials and display Products screen', async () => {
    await loginPage.login(
      MOBILE_CREDENTIALS.valid.username,
      MOBILE_CREDENTIALS.valid.password
    );

    await productsPage.waitForScreen();
    await expect(productsPage.productsHeader).toBeDisplayed();
  });

  it('[MOB-003] should display appropriate error message for invalid credentials', async () => {
    await loginPage.login(
      MOBILE_CREDENTIALS.invalid.username,
      MOBILE_CREDENTIALS.invalid.password
    );

    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain(MOBILE_EXPECTED_MESSAGES.invalidLogin);
    await expect(loginPage.loginButton).toBeDisplayed();
  });
});
