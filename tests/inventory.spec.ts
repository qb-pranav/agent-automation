import { test, expect } from '../src/fixtures/testFixtures';
import { testData } from '../src/data/testData';

test.describe('Inventory and Cart', () => {
  test('product listing displays expected products and prices', async ({
    authenticatedInventoryPage,
  }) => {
    await expect(authenticatedInventoryPage.pageTitle).toHaveText('Products');
    await expect(authenticatedInventoryPage.inventoryItems).toHaveCount(
      testData.products.expectedCount,
    );

    const names = await authenticatedInventoryPage.getProductNames();
    const prices = await authenticatedInventoryPage.getProductPrices();

    expect(names).toContain(testData.products.backpack);
    expect(names.every((name) => name.length > 0)).toBeTruthy();
    expect(prices.every((price) => /^\$\d+\.\d{2}$/.test(price))).toBeTruthy();
  });

  test('adding a product to the cart updates badge and cart contents', async ({
    page,
    authenticatedInventoryPage,
    cartPage,
  }) => {
    const targetProduct = testData.products.backpack;

    await authenticatedInventoryPage.addProductToCartByName(targetProduct);
    await expect(authenticatedInventoryPage.cartBadge).toHaveText('1');

    await authenticatedInventoryPage.openCart();
    await expect(page).toHaveURL(new RegExp(testData.routes.cart));
    await expect(cartPage.pageTitle).toHaveText('Your Cart');

    const cartItems = await cartPage.getCartItemNames();
    expect(cartItems).toEqual([targetProduct]);
  });
});

