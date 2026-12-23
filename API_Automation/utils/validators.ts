import { expect } from '@playwright/test';
import { LoginSuccessResponse, Product, ProductsListResponse } from './types';

/**
 * Reusable response contract validators for DummyJSON endpoints.
 */
export function validateLoginSuccessBody(body: LoginSuccessResponse, expectedUsername: string): void {
  expect(typeof body.id).toBe('number');
  expect(body.id).toBeGreaterThan(0);
  expect(body.username).toBe(expectedUsername);
  expect(typeof body.email).toBe('string');
  expect(body.email).toContain('@');
  expect(typeof body.firstName).toBe('string');
  expect(typeof body.lastName).toBe('string');
  expect(typeof body.accessToken).toBe('string');
  expect(body.accessToken.length).toBeGreaterThan(20);
  expect(typeof body.refreshToken).toBe('string');
  expect(body.refreshToken.length).toBeGreaterThan(20);
}

export function validateProductSchema(product: Product): void {
  expect(typeof product.id).toBe('number');
  expect(product.id).toBeGreaterThan(0);
  expect(typeof product.title).toBe('string');
  expect(product.title.trim().length).toBeGreaterThan(0);
  expect(typeof product.price).toBe('number');
  expect(product.price).toBeGreaterThanOrEqual(0);
  expect(typeof product.category).toBe('string');
  expect(typeof product.stock).toBe('number');
  expect(typeof product.rating).toBe('number');
}

export function validateProductsListBody(body: ProductsListResponse): void {
  expect(Array.isArray(body.products)).toBe(true);
  expect(body.products.length).toBeGreaterThan(0);
  expect(typeof body.total).toBe('number');
  expect(body.total).toBeGreaterThanOrEqual(body.products.length);
  expect(typeof body.skip).toBe('number');
  expect(typeof body.limit).toBe('number');
}
