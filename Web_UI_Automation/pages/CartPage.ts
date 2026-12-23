import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { parsePrice } from '../utils/helpers';

export interface CartItemDetails {
  name: string;
  priceText: string;
  price: number;
  quantity: number;
}

/**
 * Page Object for the SauceDemo Shopping Cart Page.
 */
export class CartPage extends BasePage {
  readonly cartItems: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.getByTestId('inventory-item');
    this.continueShoppingButton = page.getByTestId('continue-shopping');
    this.checkoutButton = page.getByTestId('checkout');
  }

  async expectLoaded(): Promise<void> {
    await this.expectTitle('Your Cart');
  }

  getCartItemByName(productName: string): Locator {
    return this.cartItems.filter({
      has: this.page.getByTestId('inventory-item-name').filter({ hasText: productName }),
    });
  }

  async getCartItemCount(): Promise<number> {
    return this.cartItems.count();
  }

  async getCartItemDetails(productName: string): Promise<CartItemDetails> {
    const item = this.getCartItemByName(productName);
    await expect(item).toBeVisible();

    const name = (await item.getByTestId('inventory-item-name').textContent())?.trim() ?? '';
    const priceText = (await item.getByTestId('inventory-item-price').textContent())?.trim() ?? '';
    const quantityText = (await item.getByTestId('item-quantity').textContent())?.trim() ?? '0';

    return {
      name,
      priceText,
      price: parsePrice(priceText),
      quantity: Number.parseInt(quantityText, 10),
    };
  }

  async expectItemInCart(
    productName: string,
    expectedPriceFormatted?: string,
    expectedQuantity = 1
  ): Promise<void> {
    const item = this.getCartItemByName(productName);
    await expect(item).toBeVisible();
    await expect(item.getByTestId('inventory-item-name')).toHaveText(productName);
    await expect(item.getByTestId('item-quantity')).toHaveText(String(expectedQuantity));

    if (expectedPriceFormatted) {
      await expect(item.getByTestId('inventory-item-price')).toHaveText(expectedPriceFormatted);
    }
  }

  async expectItemNotInCart(productName: string): Promise<void> {
    await expect(this.getCartItemByName(productName)).toHaveCount(0);
  }

  async removeItem(productName: string): Promise<void> {
    const item = this.getCartItemByName(productName);
    await expect(item).toBeVisible();
    await item.getByRole('button', { name: 'Remove' }).click();
    await expect(item).toHaveCount(0);
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
