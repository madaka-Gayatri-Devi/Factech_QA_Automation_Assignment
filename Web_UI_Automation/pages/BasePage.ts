import { Locator, Page, expect } from '@playwright/test';

/**
 * Base Page Object providing shared helpers inherited by all page objects.
 */
export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateTo(path: string): Promise<void> {
    await this.page.goto(path);
  }

  async getPageTitle(): Promise<Locator> {
    return this.page.getByTestId('title');
  }

  async expectUrl(urlPattern: RegExp | string): Promise<void> {
    await expect(this.page).toHaveURL(urlPattern);
  }

  async expectTitle(expectedTitle: string): Promise<void> {
    await expect(this.page.getByTestId('title')).toHaveText(expectedTitle);
  }
}
