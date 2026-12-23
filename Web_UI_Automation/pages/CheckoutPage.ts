import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { CustomerInfo } from '../test-data/testData';
import { parsePrice, roundCurrency } from '../utils/helpers';

export interface OrderSummary {
  subtotal: number;
  tax: number;
  total: number;
  itemNames: string[];
}

/**
 * Page Object covering Checkout Step One (Info), Step Two (Overview), and Complete pages.
 */
export class CheckoutPage extends BasePage {
  // Step One: Your Information
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly errorBanner: Locator;

  // Step Two: Overview
  readonly summaryItems: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;

  // Complete
  readonly completeHeader: Locator;
  readonly completeText: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.cancelButton = page.getByTestId('cancel');
    this.errorBanner = page.getByTestId('error');

    this.summaryItems = page.getByTestId('inventory-item');
    this.subtotalLabel = page.getByTestId('subtotal-label');
    this.taxLabel = page.getByTestId('tax-label');
    this.totalLabel = page.getByTestId('total-label');
    this.finishButton = page.getByTestId('finish');

    this.completeHeader = page.getByTestId('complete-header');
    this.completeText = page.getByTestId('complete-text');
    this.backHomeButton = page.getByTestId('back-to-products');
  }

  async expectInformationStepLoaded(): Promise<void> {
    await this.expectTitle('Checkout: Your Information');
    await expect(this.firstNameInput).toBeVisible();
  }

  async fillCustomerInformation(customer: Partial<CustomerInfo>): Promise<void> {
    if (customer.firstName !== undefined) {
      await this.firstNameInput.fill(customer.firstName);
    }
    if (customer.lastName !== undefined) {
      await this.lastNameInput.fill(customer.lastName);
    }
    if (customer.postalCode !== undefined) {
      await this.postalCodeInput.fill(customer.postalCode);
    }
  }

  async continueToOverview(): Promise<void> {
    await this.continueButton.click();
  }

  async submitCustomerInformation(customer: CustomerInfo): Promise<void> {
    await this.fillCustomerInformation(customer);
    await this.continueToOverview();
  }

  async expectValidationError(expectedMessage: string): Promise<void> {
    await expect(this.errorBanner).toBeVisible();
    await expect(this.errorBanner).toHaveText(expectedMessage);
  }

  async expectOverviewStepLoaded(): Promise<void> {
    await this.expectTitle('Checkout: Overview');
    await expect(this.subtotalLabel).toBeVisible();
    await expect(this.totalLabel).toBeVisible();
  }

  async getOrderSummary(): Promise<OrderSummary> {
    const subtotalText = (await this.subtotalLabel.textContent()) ?? '';
    const taxText = (await this.taxLabel.textContent()) ?? '';
    const totalText = (await this.totalLabel.textContent()) ?? '';
    const itemNames = (
      await this.summaryItems.getByTestId('inventory-item-name').allTextContents()
    ).map((text) => text.trim());

    return {
      subtotal: parsePrice(subtotalText),
      tax: parsePrice(taxText),
      total: parsePrice(totalText),
      itemNames,
    };
  }

  async expectSummaryTotalsAccurate(expectedSubtotal: number): Promise<void> {
    const summary = await this.getOrderSummary();
    expect(roundCurrency(summary.subtotal)).toBe(roundCurrency(expectedSubtotal));
    expect(roundCurrency(summary.subtotal + summary.tax)).toBe(roundCurrency(summary.total));
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }

  async expectOrderComplete(expectedHeader: string, expectedText?: string): Promise<void> {
    await this.expectTitle('Checkout: Complete!');
    await expect(this.completeHeader).toBeVisible();
    await expect(this.completeHeader).toHaveText(expectedHeader);
    if (expectedText) {
      await expect(this.completeText).toHaveText(expectedText);
    }
  }

  async backToProducts(): Promise<void> {
    await this.backHomeButton.click();
  }
}
