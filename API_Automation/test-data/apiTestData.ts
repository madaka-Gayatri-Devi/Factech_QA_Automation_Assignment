import { API_ENV } from '../utils/env';
import { AddProductRequestPayload, LoginRequestPayload } from '../utils/types';

export const ENDPOINTS = {
  authLogin: '/auth/login',
  products: '/products',
  addProduct: '/products/add',
} as const;

export const LOGIN_PAYLOADS: Record<'valid' | 'invalid', LoginRequestPayload> = {
  valid: {
    username: API_ENV.validUsername,
    password: API_ENV.validPassword,
    expiresInMins: 30,
  },
  invalid: {
    username: 'invalid_qa_user',
    password: 'wrong_password_123',
  },
};

export const NEW_PRODUCT_PAYLOAD: AddProductRequestPayload = {
  title: 'Factech Smart IoT Sensor',
  description: 'Industrial temperature and vibration sensor for smart facility monitoring.',
  price: 149.99,
  category: 'electronics',
  brand: 'Factech',
  stock: 25,
};

export const EXPECTED_ERROR_MESSAGES = {
  invalidCredentials: 'Invalid credentials',
} as const;
