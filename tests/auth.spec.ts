import { test, expect } from '../src/fixtures/testFixtures';
import { testData } from '../src/data/testData';

test.describe('Authentication', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('valid login redirects to inventory page', async ({
    page,
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.login(
      testData.users.standard.username,
      testData.users.standard.password,
    );

    await expect(page).toHaveURL(new RegExp(testData.routes.inventory));
    await expect(inventoryPage.pageTitle).toHaveText('Products');
  });

  test('invalid login displays error message', async ({ loginPage }) => {
    await loginPage.login(
      testData.users.invalid.username,
      testData.users.invalid.password,
    );

    await expect(loginPage.errorBanner).toBeVisible();
    await expect(loginPage.errorBanner).toHaveText(
      testData.messages.invalidCredentialsError,
    );
  });

  test('empty credentials display required username error', async ({
    loginPage,
  }) => {
    await loginPage.login('', '');

    await expect(loginPage.errorBanner).toBeVisible();
    await expect(loginPage.errorBanner).toHaveText(
      testData.messages.usernameRequiredError,
    );
  });

  test('locked-out user login displays locked-out error', async ({
    loginPage,
  }) => {
    await loginPage.login(
      testData.users.lockedOut.username,
      testData.users.lockedOut.password,
    );

    await expect(loginPage.errorBanner).toBeVisible();
    await expect(loginPage.errorBanner).toHaveText(
      testData.messages.lockedOutError,
    );
  });
});

