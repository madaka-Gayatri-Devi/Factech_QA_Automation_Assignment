import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CREDENTIALS, PRODUCTS } from '../test-data/testData';

test.describe('Products Catalog', () => {
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);

    await loginPage.open();
    await loginPage.login(CREDENTIALS.valid.username, CREDENTIALS.valid.password);
    await productsPage.expectLoaded();
  });

  test('[WEB-005] should display products with valid names and prices', async () => {
    const allProducts = await productsPage.getAllProducts();

    expect(allProducts.length).toBeGreaterThanOrEqual(6);
    for (const product of allProducts) {
      expect(product.name.length).toBeGreaterThan(0);
      expect(product.priceText).toMatch(/^\$\d+\.\d{2}$/);
      expect(product.price).toBeGreaterThan(0);
    }

    const backpackPrice = await productsPage.getProductPrice(PRODUCTS.backpack.name);
    expect(backpackPrice).toBe(PRODUCTS.backpack.priceFormatted);
  });

  test('[WEB-006] should add a single product to the cart and update cart badge count', async () => {
    await productsPage.expectCartBadgeCount(0);

    await productsPage.addProductToCart(PRODUCTS.backpack.name);

    await productsPage.expectCartBadgeCount(1);
  });

  test('[WEB-007] should add multiple products to the cart and display accurate badge count', async () => {
    const itemsToAdd = [
      PRODUCTS.backpack.name,
      PRODUCTS.bikeLight.name,
      PRODUCTS.boltTShirt.name,
    ];

    await productsPage.addMultipleProductsToCart(itemsToAdd);

    await productsPage.expectCartBadgeCount(itemsToAdd.length);
  });
});
