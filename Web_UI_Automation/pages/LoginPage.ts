import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { ROUTES } from '../test-data/testData';

/**
 * Page Object for the SauceDemo Login Page.
 */
export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorBanner: Locator;
  readonly errorDismissButton: Locator;
  readonly appLogo: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByTestId('username');
    this.passwordInput = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.errorBanner = page.getByTestId('error');
    this.errorDismissButton = page.getByTestId('error-button');
    this.appLogo = page.locator('.login_logo');
  }

  async open(): Promise<void> {
    await this.navigateTo(ROUTES.login);
    await expect(this.loginButton).toBeVisible();
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async expectErrorMessage(expectedMessage: string): Promise<void> {
    await expect(this.errorBanner).toBeVisible();
    await expect(this.errorBanner).toHaveText(expectedMessage);
  }

  async dismissError(): Promise<void> {
    await this.errorDismissButton.click();
    await expect(this.errorBanner).toBeHidden();
  }

  async expectLoginPageVisible(): Promise<void> {
    await expect(this.appLogo).toHaveText('Swag Labs');
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }
}
