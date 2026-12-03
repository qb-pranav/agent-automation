import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object for the SauceDemo inventory (products) page.
 */
export class InventoryPage extends BasePage {
  readonly pageTitle: Locator;
  readonly inventoryItems: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('[data-test="title"]');
    this.inventoryItems = page.locator('.inventory_item');
    this.itemNames = page.locator('.inventory_item_name');
    this.itemPrices = page.locator('.inventory_item_price');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async getTitleText(): Promise<string> {
    return (await this.pageTitle.textContent())?.trim() ?? '';
  }

  async getProductCount(): Promise<number> {
    return this.inventoryItems.count();
  }

  async getProductNames(): Promise<string[]> {
    const names = await this.itemNames.allTextContents();
    return names.map((name) => name.trim());
  }

  async getProductPrices(): Promise<string[]> {
    const prices = await this.itemPrices.allTextContents();
    return prices.map((price) => price.trim());
  }

  async addProductToCartByName(productName: string): Promise<void> {
    const productCard = this.inventoryItems.filter({
      has: this.page.locator('.inventory_item_name', { hasText: productName }),
    });
    await productCard.getByRole('button', { name: /add to cart/i }).click();
  }

  async getCartBadgeCount(): Promise<number> {
    if ((await this.cartBadge.count()) === 0) {
      return 0;
    }
    const text = (await this.cartBadge.textContent())?.trim() ?? '0';
    return Number(text);
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}

