import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import {
  CHECKOUT_CUSTOMER,
  CREDENTIALS,
  EXPECTED_MESSAGES,
  PRODUCTS,
  ROUTES,
} from '../test-data/testData';

test.describe('End-to-End Purchase Flow', () => {
  test('[WEB-013] should complete full purchase from login to order confirmation', async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // 1. Login with valid credentials
    await loginPage.open();
    await loginPage.login(CREDENTIALS.valid.username, CREDENTIALS.valid.password);
    await productsPage.expectUrl(ROUTES.inventory);
    await productsPage.expectLoaded();

    // 2. Add two products to cart and verify badge
    const selectedProducts = [PRODUCTS.backpack, PRODUCTS.bikeLight];
    await productsPage.addMultipleProductsToCart(selectedProducts.map((p) => p.name));
    await productsPage.expectCartBadgeCount(selectedProducts.length);

    // 3. Open cart and verify product details
    await productsPage.openCart();
    await cartPage.expectUrl(ROUTES.cart);
    await cartPage.expectLoaded();
    for (const product of selectedProducts) {
      await cartPage.expectItemInCart(product.name, product.priceFormatted, 1);
    }

    // 4. Proceed to checkout and submit customer information
    await cartPage.proceedToCheckout();
    await checkoutPage.expectUrl(ROUTES.checkoutStepOne);
    await checkoutPage.expectInformationStepLoaded();
    await checkoutPage.submitCustomerInformation(CHECKOUT_CUSTOMER);

    // 5. Verify checkout overview summary and totals
    await checkoutPage.expectUrl(ROUTES.checkoutStepTwo);
    await checkoutPage.expectOverviewStepLoaded();
    const summary = await checkoutPage.getOrderSummary();
    expect(summary.itemNames).toEqual(selectedProducts.map((p) => p.name));
    const expectedSubtotal = selectedProducts.reduce((sum, p) => sum + p.price, 0);
    await checkoutPage.expectSummaryTotalsAccurate(expectedSubtotal);

    // 6. Finish order and assert confirmation message
    await checkoutPage.finishOrder();
    await checkoutPage.expectUrl(ROUTES.checkoutComplete);
    await checkoutPage.expectOrderComplete(
      EXPECTED_MESSAGES.orderConfirmationHeader,
      EXPECTED_MESSAGES.orderConfirmationText
    );
    await productsPage.expectCartBadgeCount(0);
  });
});
