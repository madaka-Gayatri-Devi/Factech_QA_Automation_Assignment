import { ENV } from '../utils/env';

export interface ProductInfo {
  name: string;
  price: number;
  priceFormatted: string;
}

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export const CREDENTIALS = {
  valid: {
    username: ENV.standardUser,
    password: ENV.password,
  },
  lockedOut: {
    username: ENV.lockedOutUser,
    password: ENV.password,
  },
  invalid: {
    username: 'invalid_user',
    password: 'wrong_password',
  },
  empty: {
    username: '',
    password: '',
  },
} as const;

export const EXPECTED_MESSAGES = {
  invalidLoginError:
    'Epic sadface: Username and password do not match any user in this service',
  lockedOutError: 'Epic sadface: Sorry, this user has been locked out.',
  usernameRequiredError: 'Epic sadface: Username is required',
  firstNameRequiredError: 'Error: First Name is required',
  lastNameRequiredError: 'Error: Last Name is required',
  postalCodeRequiredError: 'Error: Postal Code is required',
  orderConfirmationHeader: 'Thank you for your order!',
  orderConfirmationText:
    'Your order has been dispatched, and will arrive just as fast as the pony can get there!',
} as const;

export const PRODUCTS: Record<'backpack' | 'bikeLight' | 'boltTShirt', ProductInfo> = {
  backpack: {
    name: 'Sauce Labs Backpack',
    price: 29.99,
    priceFormatted: '$29.99',
  },
  bikeLight: {
    name: 'Sauce Labs Bike Light',
    price: 9.99,
    priceFormatted: '$9.99',
  },
  boltTShirt: {
    name: 'Sauce Labs Bolt T-Shirt',
    price: 15.99,
    priceFormatted: '$15.99',
  },
};

export const CHECKOUT_CUSTOMER: CustomerInfo = {
  firstName: 'Aarav',
  lastName: 'Sharma',
  postalCode: '110001',
};

export const ROUTES = {
  login: '/',
  inventory: /\/inventory\.html$/,
  cart: /\/cart\.html$/,
  checkoutStepOne: /\/checkout-step-one\.html$/,
  checkoutStepTwo: /\/checkout-step-two\.html$/,
  checkoutComplete: /\/checkout-complete\.html$/,
} as const;
