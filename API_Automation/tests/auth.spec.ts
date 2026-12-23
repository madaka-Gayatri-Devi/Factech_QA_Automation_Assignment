import { test, expect } from '@playwright/test';
import { AuthService } from '../services/AuthService';
import { EXPECTED_ERROR_MESSAGES, LOGIN_PAYLOADS } from '../test-data/apiTestData';
import { ApiErrorResponse, LoginSuccessResponse } from '../utils/types';
import { validateLoginSuccessBody } from '../utils/validators';

test.describe('Authentication API (/auth/login)', () => {
  test('[API-001] POST /auth/login should return 200, access token, and user details for valid credentials', async ({
    request,
  }) => {
    const authService = new AuthService(request);

    const response = await authService.login(LOGIN_PAYLOADS.valid);
    expect(response.status()).toBe(200);
    expect(response.ok()).toBe(true);

    const body = (await response.json()) as LoginSuccessResponse;
    validateLoginSuccessBody(body, LOGIN_PAYLOADS.valid.username);
  });

  test('[API-002] POST /auth/login should return 400 and error message for invalid credentials', async ({
    request,
  }) => {
    const authService = new AuthService(request);

    const response = await authService.login(LOGIN_PAYLOADS.invalid);
    expect(response.status()).toBe(400);
    expect(response.ok()).toBe(false);

    const body = (await response.json()) as ApiErrorResponse;
    expect(body).toHaveProperty('message');
    expect(body.message).toBe(EXPECTED_ERROR_MESSAGES.invalidCredentials);
  });
});
