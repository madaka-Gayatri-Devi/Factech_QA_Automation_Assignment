import type { ChainablePromiseElement } from 'webdriverio';

/**
 * Base Page Object providing reusable wait and interaction wrappers for mobile screens.
 */
export abstract class BasePage {
  protected async waitForVisible(
    element: ChainablePromiseElement,
    timeout = 15_000
  ): Promise<void> {
    await element.waitForDisplayed({ timeout });
  }

  protected async tap(element: ChainablePromiseElement): Promise<void> {
    await this.waitForVisible(element);
    await element.click();
  }

  protected async enterText(element: ChainablePromiseElement, value: string): Promise<void> {
    await this.waitForVisible(element);
    await element.clearValue();
    await element.setValue(value);
  }

  protected async getText(element: ChainablePromiseElement): Promise<string> {
    await this.waitForVisible(element);
    return (await element.getText()).trim();
  }

  async hideKeyboardIfShown(): Promise<void> {
    try {
      if (await driver.isKeyboardShown()) {
        await driver.hideKeyboard();
      }
    } catch {
      // Keyboard hiding is optional across simulators/devices.
    }
  }
}
