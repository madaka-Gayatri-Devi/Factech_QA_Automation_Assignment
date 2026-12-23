import { BasePage } from './BasePage';

/**
 * Page Object for the Swag Labs Mobile App Login Screen.
 * Uses cross-platform Accessibility IDs (`~...`) shared by Android and iOS builds.
 */
export class LoginPage extends BasePage {
  get usernameInput() {
    return $('~test-Username');
  }

  get passwordInput() {
    return $('~test-Password');
  }

  get loginButton() {
    return $('~test-LOGIN');
  }

  get errorContainer() {
    return $('~test-Error message');
  }

  get errorMessageText() {
    return driver.isAndroid
      ? $('//*[@content-desc="test-Error message"]//android.widget.TextView')
      : $('//*[@name="test-Error message"]//XCUIElementTypeStaticText');
  }

  async isDisplayed(): Promise<boolean> {
    return this.loginButton.isDisplayed();
  }

  async waitForScreen(): Promise<void> {
    await this.waitForVisible(this.usernameInput);
    await this.waitForVisible(this.passwordInput);
    await this.waitForVisible(this.loginButton);
  }

  async login(username: string, password: string): Promise<void> {
    await this.enterText(this.usernameInput, username);
    await this.enterText(this.passwordInput, password);
    await this.hideKeyboardIfShown();
    await this.tap(this.loginButton);
  }

  async getErrorMessage(): Promise<string> {
    await this.waitForVisible(this.errorContainer);
    return this.getText(this.errorMessageText);
  }
}
