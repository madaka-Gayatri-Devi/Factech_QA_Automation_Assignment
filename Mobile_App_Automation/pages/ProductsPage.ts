import { BasePage } from './BasePage';
import { byExactText, parseBadgeCount } from '../utils/mobileHelpers';

/**
 * Page Object for the Swag Labs Mobile App Products Catalog Screen.
 */
export class ProductsPage extends BasePage {
  get productsHeader() {
    return $('~test-PRODUCTS');
  }

  get productItems() {
    return $$('~test-Item');
  }

  get productTitles() {
    return $$('~test-Item title');
  }

  get addToCartButtons() {
    return $$('~test-ADD TO CART');
  }

  get removeButtons() {
    return $$('~test-REMOVE');
  }

  get cartButton() {
    return $('~test-Cart');
  }

  get cartBadgeText() {
    return driver.isAndroid
      ? $('//*[@content-desc="test-Cart"]//android.widget.TextView')
      : $('//*[@name="test-Cart"]//XCUIElementTypeStaticText');
  }

  async waitForScreen(): Promise<void> {
    await this.waitForVisible(this.productsHeader);
  }

  async getProductCount(): Promise<number> {
    await this.waitForScreen();
    const items = await this.productItems;
    return items.length;
  }

  async getFirstProductTitle(): Promise<string> {
    const titles = this.productTitles;
    if ((await titles.length) === 0) {
      throw new Error('No product titles found on Products screen.');
    }
    return (await titles[0].getText()).trim();
  }

  async addFirstProductToCart(): Promise<void> {
    const buttons = this.addToCartButtons;
    if ((await buttons.length) === 0) {
      throw new Error('No "ADD TO CART" buttons found on Products screen.');
    }
    await this.tap(buttons[0]);
  }

  async addProductByName(productName: string): Promise<void> {
    const titleElement = $(byExactText(productName));
    await this.tap(titleElement);
    const detailAddButton = $('~test-ADD TO CART');
    await this.tap(detailAddButton);
    const backButton = $('~test-BACK TO PRODUCTS');
    await this.tap(backButton);
    await this.waitForScreen();
  }

  async getCartBadgeCount(): Promise<number> {
    const isVisible = await this.cartBadgeText.isDisplayed().catch(() => false);
    if (!isVisible) {
      return 0;
    }
    const raw = await this.cartBadgeText.getText();
    return parseBadgeCount(raw);
  }

  async openCart(): Promise<void> {
    await this.tap(this.cartButton);
  }
}
