import { type Locator } from '@playwright/test';

export class Header {
  readonly cartBadge: Locator;
  private readonly cartLink: Locator;

  constructor(root: Locator) {
    this.cartBadge = root.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = root.locator('[data-test="shopping-cart-link"]');
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
