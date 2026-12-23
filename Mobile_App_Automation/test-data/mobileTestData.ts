import { MOBILE_ENV } from '../config/env.config';

export const MOBILE_CREDENTIALS = {
  valid: {
    username: MOBILE_ENV.credentials.username,
    password: MOBILE_ENV.credentials.password,
  },
  invalid: {
    username: 'invalid_user',
    password: 'wrong_password',
  },
  lockedOut: {
    username: 'locked_out_user',
    password: MOBILE_ENV.credentials.password,
  },
} as const;

export const MOBILE_EXPECTED_MESSAGES = {
  invalidLogin: 'Username and password do not match any user in this service.',
  lockedOut: 'Sorry, this user has been locked out.',
} as const;

export const MOBILE_PRODUCTS = {
  backpack: {
    name: 'Sauce Labs Backpack',
    price: '$29.99',
  },
  bikeLight: {
    name: 'Sauce Labs Bike Light',
    price: '$9.99',
  },
} as const;
