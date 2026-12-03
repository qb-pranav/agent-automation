import { Page } from '@playwright/test';

/**
 * BasePage provides shared navigation and page-level helpers
 * inherited by all concrete Page Objects.
 */
export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateTo(path: string): Promise<void> {
    await this.page.goto(path);
  }

  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }
}

