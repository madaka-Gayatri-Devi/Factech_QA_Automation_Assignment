import { BasePage } from './BasePage';
import { byChildText } from '../utils/mobileHelpers';

/**
 * Page Object for the Swag Labs Mobile App Shopping Cart Screen.
 */
export class CartPage extends BasePage {
  get cartContent() {
    return $('~test-Cart Content');
  }

  get cartItems() {
    return $$('~test-Item');
  }

  get itemDescriptions() {
    return $$('~test-Description');
  }

  get itemPrices() {
    return $$('~test-Price');
  }

  get removeButton() {
    return $('~test-REMOVE');
  }

  get continueShoppingButton() {
    return $('~test-CONTINUE SHOPPING');
  }

  get checkoutButton() {
    return $('~test-CHECKOUT');
  }

  async waitForScreen(): Promise<void> {
    await this.waitForVisible(this.cartContent);
  }

  async getCartItemCount(): Promise<number> {
    await this.waitForScreen();
    const items = await this.cartItems;
    return items.length;
  }

  async isProductDisplayed(productName: string): Promise<boolean> {
    const locator = byChildText('test-Description', productName);
    const element = $(locator);
    return element.isDisplayed();
  }

  async getFirstItemPrice(): Promise<string> {
    const prices = this.itemPrices;
    if ((await prices.length) === 0) {
      throw new Error('No product prices found in cart.');
    }
    return (await prices[0].getText()).trim();
  }

  async getFirstItemDescription(): Promise<string> {
    const descriptions = this.itemDescriptions;
    if ((await descriptions.length) === 0) {
      throw new Error('No product descriptions found in cart.');
    }
    return (await descriptions[0].getText()).trim();
  }

  async removeFirstItem(): Promise<void> {
    await this.tap(this.removeButton);
  }

  async continueShopping(): Promise<void> {
    await this.tap(this.continueShoppingButton);
  }
}
