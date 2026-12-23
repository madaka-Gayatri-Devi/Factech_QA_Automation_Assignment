import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

/**
 * Centralized environment configuration with public demo defaults.
 * Override values via a local `.env` file (excluded from Git via .gitignore).
 */
export const ENV = {
  baseUrl: process.env.BASE_URL ?? 'https://www.saucedemo.com',
  standardUser: process.env.STANDARD_USER ?? 'standard_user',
  lockedOutUser: process.env.LOCKED_OUT_USER ?? 'locked_out_user',
  password: process.env.SAUCE_PASSWORD ?? 'secret_sauce',
} as const;
