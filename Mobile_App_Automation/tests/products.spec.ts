import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { MOBILE_ENV } from '../config/env.config';
import { MOBILE_CREDENTIALS } from '../test-data/mobileTestData';
import { resetAppState } from '../utils/mobileHelpers';

describe('Mobile Products Catalog', () => {
  const loginPage = new LoginPage();
  const productsPage = new ProductsPage();

  beforeEach(async () => {
    const appId =
      MOBILE_ENV.platform === 'ios'
        ? MOBILE_ENV.ios.bundleId
        : MOBILE_ENV.android.appPackage;
    await resetAppState(appId);
    await loginPage.waitForScreen();
    await loginPage.login(
      MOBILE_CREDENTIALS.valid.username,
      MOBILE_CREDENTIALS.valid.password
    );
    await productsPage.waitForScreen();
  });

  it('[MOB-004] should display products on the catalog screen after login', async () => {
    const productCount = await productsPage.getProductCount();
    expect(productCount).toBeGreaterThan(0);

    const firstTitle = await productsPage.getFirstProductTitle();
    expect(firstTitle.length).toBeGreaterThan(0);
  });

  it('[MOB-005] should add a product to the cart and update the cart badge count', async () => {
    const initialBadge = await productsPage.getCartBadgeCount();
    expect(initialBadge).toBe(0);

    await productsPage.addFirstProductToCart();

    const updatedBadge = await productsPage.getCartBadgeCount();
    expect(updatedBadge).toBe(1);
  });
});
