import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { parsePrice } from '../utils/helpers';

export interface InventoryItemDetails {
  name: string;
  priceText: string;
  price: number;
}

/**
 * Page Object for the SauceDemo Products / Inventory Page.
 */
export class ProductsPage extends BasePage {
  readonly inventoryContainer: Locator;
  readonly inventoryItems: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly sortDropdown: Locator;

  constructor(page: Page) {
    super(page);
    this.inventoryContainer = page.getByTestId('inventory-list');
    this.inventoryItems = page.getByTestId('inventory-item');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.sortDropdown = page.getByTestId('product-sort-container');
  }

  async expectLoaded(): Promise<void> {
    await this.expectTitle('Products');
    await expect(this.inventoryContainer).toBeVisible();
  }

  getProductCardByName(productName: string): Locator {
    return this.inventoryItems.filter({
      has: this.page.getByTestId('inventory-item-name').filter({ hasText: productName }),
    });
  }

  async getAllProducts(): Promise<InventoryItemDetails[]> {
    const count = await this.inventoryItems.count();
    const products: InventoryItemDetails[] = [];

    for (let i = 0; i < count; i++) {
      const card = this.inventoryItems.nth(i);
      const name = (await card.getByTestId('inventory-item-name').textContent())?.trim() ?? '';
      const priceText = (await card.getByTestId('inventory-item-price').textContent())?.trim() ?? '';
      products.push({
        name,
        priceText,
        price: parsePrice(priceText),
      });
    }

    return products;
  }

  async getProductPrice(productName: string): Promise<string> {
    const card = this.getProductCardByName(productName);
    await expect(card).toBeVisible();
    const price = (await card.getByTestId('inventory-item-price').textContent())?.trim();
    if (!price) {
      throw new Error(`Price not found for product: "${productName}"`);
    }
    return price;
  }

  async addProductToCart(productName: string): Promise<void> {
    const card = this.getProductCardByName(productName);
    await expect(card).toBeVisible();
    const addButton = card.getByRole('button', { name: 'Add to cart' });
    await addButton.click();
    await expect(card.getByRole('button', { name: 'Remove' })).toBeVisible();
  }

  async addMultipleProductsToCart(productNames: string[]): Promise<void> {
    for (const name of productNames) {
      await this.addProductToCart(name);
    }
  }

  async removeProductFromCart(productName: string): Promise<void> {
    const card = this.getProductCardByName(productName);
    await card.getByRole('button', { name: 'Remove' }).click();
    await expect(card.getByRole('button', { name: 'Add to cart' })).toBeVisible();
  }

  async expectCartBadgeCount(expectedCount: number): Promise<void> {
    if (expectedCount === 0) {
      await expect(this.cartBadge).toBeHidden();
    } else {
      await expect(this.cartBadge).toBeVisible();
      await expect(this.cartBadge).toHaveText(String(expectedCount));
    }
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async sortBy(optionValue: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortDropdown.selectOption(optionValue);
  }
}
