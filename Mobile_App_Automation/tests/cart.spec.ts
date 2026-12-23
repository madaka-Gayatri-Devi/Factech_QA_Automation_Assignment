import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { MOBILE_ENV } from '../config/env.config';
import { MOBILE_CREDENTIALS, MOBILE_PRODUCTS } from '../test-data/mobileTestData';
import { resetAppState } from '../utils/mobileHelpers';

describe('Mobile Shopping Cart', () => {
  const loginPage = new LoginPage();
  const productsPage = new ProductsPage();
  const cartPage = new CartPage();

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

  it('[MOB-006] should open the cart and display added product details and accurate item count', async () => {
    await productsPage.addProductByName(MOBILE_PRODUCTS.backpack.name);
    expect(await productsPage.getCartBadgeCount()).toBe(1);

    await productsPage.openCart();
    await cartPage.waitForScreen();

    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(1);

    const isDisplayed = await cartPage.isProductDisplayed(MOBILE_PRODUCTS.backpack.name);
    expect(isDisplayed).toBe(true);

    const price = await cartPage.getFirstItemPrice();
    expect(price).toBe(MOBILE_PRODUCTS.backpack.price);
  });
});
