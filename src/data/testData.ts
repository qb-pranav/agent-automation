import { envConfig } from '../config/env';

export const testData = {
  users: {
    standard: {
      username: envConfig.standardUser,
      password: envConfig.password,
    },
    lockedOut: {
      username: envConfig.lockedOutUser,
      password: envConfig.password,
    },
    invalid: {
      username: 'invalid_user',
      password: 'wrong_password',
    },
  },
  routes: {
    login: '/',
    inventory: '/inventory.html',
    cart: '/cart.html',
  },
  messages: {
    usernameRequiredError: 'Epic sadface: Username is required',
    invalidCredentialsError:
      'Epic sadface: Username and password do not match any user in this service',
    lockedOutError:
      'Epic sadface: Sorry, this user has been locked out.',
  },
  products: {
    expectedCount: 6,
    backpack: 'Sauce Labs Backpack',
    bikeLight: 'Sauce Labs Bike Light',
    boltTShirt: 'Sauce Labs Bolt T-Shirt',
  },
} as const;

