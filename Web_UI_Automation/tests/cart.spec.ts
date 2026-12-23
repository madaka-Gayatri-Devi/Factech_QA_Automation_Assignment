import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CREDENTIALS, PRODUCTS, ROUTES } from '../test-data/testData';

test.describe('Shopping Cart', () => {
  let productsPage: ProductsPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);

    await loginPage.open();
    await loginPage.login(CREDENTIALS.valid.username, CREDENTIALS.valid.password);
    await productsPage.expectLoaded();
  });

  test('[WEB-008] should display added products with accurate name, price, and quantity', async () => {
    await productsPage.addMultipleProductsToCart([
      PRODUCTS.backpack.name,
      PRODUCTS.bikeLight.name,
    ]);
    await productsPage.openCart();

    await cartPage.expectUrl(ROUTES.cart);
    await cartPage.expectLoaded();
    expect(await cartPage.getCartItemCount()).toBe(2);

    await cartPage.expectItemInCart(PRODUCTS.backpack.name, PRODUCTS.backpack.priceFormatted, 1);
    await cartPage.expectItemInCart(PRODUCTS.bikeLight.name, PRODUCTS.bikeLight.priceFormatted, 1);
  });

  test('[WEB-009] should remove a product from the cart and update item count', async () => {
    await productsPage.addMultipleProductsToCart([
      PRODUCTS.backpack.name,
      PRODUCTS.bikeLight.name,
    ]);
    await productsPage.openCart();
    await cartPage.expectLoaded();

    await cartPage.removeItem(PRODUCTS.backpack.name);

    await cartPage.expectItemNotInCart(PRODUCTS.backpack.name);
    await cartPage.expectItemInCart(PRODUCTS.bikeLight.name, PRODUCTS.bikeLight.priceFormatted, 1);
    expect(await cartPage.getCartItemCount()).toBe(1);
    await productsPage.expectCartBadgeCount(1);
  });

  test('[WEB-010] should navigate back to products page when clicking Continue Shopping', async () => {
    await productsPage.addProductToCart(PRODUCTS.backpack.name);
    await productsPage.openCart();
    await cartPage.expectLoaded();

    await cartPage.continueShopping();

    await productsPage.expectUrl(ROUTES.inventory);
    await productsPage.expectLoaded();
    await productsPage.expectCartBadgeCount(1);
  });
});
