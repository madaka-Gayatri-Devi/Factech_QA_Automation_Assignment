import { APIRequestContext, APIResponse } from '@playwright/test';
import { ApiClient } from './ApiClient';
import { ENDPOINTS } from '../test-data/apiTestData';
import { AddProductRequestPayload } from '../utils/types';

/**
 * Service class for DummyJSON Products endpoints.
 */
export class ProductsService extends ApiClient {
  constructor(request: APIRequestContext) {
    super(request);
  }

  async getAllProducts(params?: { limit?: number; skip?: number }): Promise<APIResponse> {
    return this.get(ENDPOINTS.products, params);
  }

  async addProduct(payload: AddProductRequestPayload): Promise<APIResponse> {
    return this.post(ENDPOINTS.addProduct, payload);
  }
}
