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

test.describe('Checkout Flow & Validation', () => {
  let productsPage: ProductsPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.open();
    await loginPage.login(CREDENTIALS.valid.username, CREDENTIALS.valid.password);
    await productsPage.expectLoaded();
    await productsPage.addMultipleProductsToCart([
      PRODUCTS.backpack.name,
      PRODUCTS.bikeLight.name,
    ]);
    await productsPage.openCart();
    await cartPage.expectLoaded();
    await cartPage.proceedToCheckout();
    await checkoutPage.expectUrl(ROUTES.checkoutStepOne);
    await checkoutPage.expectInformationStepLoaded();
  });

  test('[WEB-011] should validate mandatory customer information fields', async () => {
    // Missing First Name
    await checkoutPage.continueToOverview();
    await checkoutPage.expectValidationError(EXPECTED_MESSAGES.firstNameRequiredError);

    // Missing Last Name
    await checkoutPage.fillCustomerInformation({ firstName: CHECKOUT_CUSTOMER.firstName });
    await checkoutPage.continueToOverview();
    await checkoutPage.expectValidationError(EXPECTED_MESSAGES.lastNameRequiredError);

    // Missing Postal Code
    await checkoutPage.fillCustomerInformation({ lastName: CHECKOUT_CUSTOMER.lastName });
    await checkoutPage.continueToOverview();
    await checkoutPage.expectValidationError(EXPECTED_MESSAGES.postalCodeRequiredError);
  });

  test('[WEB-012] should display accurate order summary after entering valid customer information', async () => {
    await checkoutPage.submitCustomerInformation(CHECKOUT_CUSTOMER);

    await checkoutPage.expectUrl(ROUTES.checkoutStepTwo);
    await checkoutPage.expectOverviewStepLoaded();

    const summary = await checkoutPage.getOrderSummary();
    expect(summary.itemNames).toEqual([PRODUCTS.backpack.name, PRODUCTS.bikeLight.name]);

    const expectedSubtotal = PRODUCTS.backpack.price + PRODUCTS.bikeLight.price;
    await checkoutPage.expectSummaryTotalsAccurate(expectedSubtotal);
  });
});
