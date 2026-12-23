import { APIRequestContext, APIResponse } from '@playwright/test';
import { ApiClient } from './ApiClient';
import { ENDPOINTS } from '../test-data/apiTestData';
import { LoginRequestPayload } from '../utils/types';

/**
 * Service class for DummyJSON Authentication endpoints.
 */
export class AuthService extends ApiClient {
  constructor(request: APIRequestContext) {
    super(request);
  }

  async login(payload: LoginRequestPayload): Promise<APIResponse> {
    return this.post(ENDPOINTS.authLogin, payload);
  }
}
