import { APIRequestContext, APIResponse } from '@playwright/test';

/**
 * Base HTTP client wrapping Playwright's native APIRequestContext.
 * Does not rely on Axios or third-party HTTP libraries.
 */
export abstract class ApiClient {
  protected readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  protected async get(
    endpoint: string,
    params?: Record<string, string | number | boolean>
  ): Promise<APIResponse> {
    return this.request.get(endpoint, { params });
  }

  protected async post<TPayload extends object>(
    endpoint: string,
    payload: TPayload,
    headers?: Record<string, string>
  ): Promise<APIResponse> {
    return this.request.post(endpoint, {
      data: payload,
      headers,
    });
  }
}
