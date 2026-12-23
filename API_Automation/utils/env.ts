import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

/**
 * Environment-driven API configuration with DummyJSON public demo defaults.
 */
export const API_ENV = {
  baseUrl: process.env.API_BASE_URL ?? 'https://dummyjson.com',
  validUsername: process.env.API_USERNAME ?? 'emilys',
  validPassword: process.env.API_PASSWORD ?? 'emilyspass',
} as const;
