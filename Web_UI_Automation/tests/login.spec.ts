import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CREDENTIALS, EXPECTED_MESSAGES, ROUTES } from '../test-data/testData';

test.describe('Login Functionality', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();
  });

  test('[WEB-001] should login successfully with valid credentials and navigate to products page', async ({
    page,
  }) => {
    const productsPage = new ProductsPage(page);

    await loginPage.login(CREDENTIALS.valid.username, CREDENTIALS.valid.password);

    await productsPage.expectUrl(ROUTES.inventory);
    await productsPage.expectLoaded();
  });

  test('[WEB-002] should display error message for invalid credentials', async () => {
    await loginPage.login(CREDENTIALS.invalid.username, CREDENTIALS.invalid.password);

    await loginPage.expectErrorMessage(EXPECTED_MESSAGES.invalidLoginError);
    await loginPage.expectLoginPageVisible();
  });

  test('[WEB-003] should display locked-out error message for locked_out_user', async () => {
    await loginPage.login(CREDENTIALS.lockedOut.username, CREDENTIALS.lockedOut.password);

    await loginPage.expectErrorMessage(EXPECTED_MESSAGES.lockedOutError);
    await loginPage.expectLoginPageVisible();
  });

  test('[WEB-004] should display validation error when submitting empty credentials', async () => {
    await loginPage.login(CREDENTIALS.empty.username, CREDENTIALS.empty.password);

    await loginPage.expectErrorMessage(EXPECTED_MESSAGES.usernameRequiredError);
    await loginPage.dismissError();
  });
});
