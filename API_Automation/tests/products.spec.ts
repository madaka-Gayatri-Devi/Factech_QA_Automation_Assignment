import { test, expect } from '@playwright/test';
import { ProductsService } from '../services/ProductsService';
import { NEW_PRODUCT_PAYLOAD } from '../test-data/apiTestData';
import { AddProductResponse, ProductsListResponse } from '../utils/types';
import { validateProductSchema, validateProductsListBody } from '../utils/validators';

test.describe('Products API (/products)', () => {
  test('[API-003] GET /products should return 200 and valid product list JSON fields', async ({
    request,
  }) => {
    const productsService = new ProductsService(request);

    const response = await productsService.getAllProducts();
    expect(response.status()).toBe(200);
    expect(response.ok()).toBe(true);

    const body = (await response.json()) as ProductsListResponse;
    validateProductsListBody(body);

    for (const product of body.products) {
      validateProductSchema(product);
    }
  });

  test('[API-004] POST /products/add should create a simulated product and return 201 with product details', async ({
    request,
  }) => {
    const productsService = new ProductsService(request);

    const response = await productsService.addProduct(NEW_PRODUCT_PAYLOAD);
    expect(response.status()).toBe(201);
    expect(response.ok()).toBe(true);

    const body = (await response.json()) as AddProductResponse;
    expect(typeof body.id).toBe('number');
    expect(body.id).toBeGreaterThan(0);
    expect(body.title).toBe(NEW_PRODUCT_PAYLOAD.title);
    expect(body.description).toBe(NEW_PRODUCT_PAYLOAD.description);
    expect(body.price).toBe(NEW_PRODUCT_PAYLOAD.price);
    expect(body.category).toBe(NEW_PRODUCT_PAYLOAD.category);
    expect(body.brand).toBe(NEW_PRODUCT_PAYLOAD.brand);
    expect(body.stock).toBe(NEW_PRODUCT_PAYLOAD.stock);
  });
});
