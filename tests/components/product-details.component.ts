import { type Locator } from '@playwright/test';

export class ProductDetails {
  readonly name: Locator;
  readonly price: Locator;
  readonly description: Locator;
  // Публічний: тест перевіряє, що напис кнопки змінився на «Remove»
  readonly removeButton: Locator;
  private readonly addButton: Locator;

  constructor(readonly root: Locator) {
    this.name = root.locator('[data-test="inventory-item-name"]');
    this.price = root.locator('[data-test="inventory-item-price"]');
    this.description = root.locator('[data-test="inventory-item-desc"]');
    this.addButton = root.getByRole('button', { name: 'Add to cart' });
    this.removeButton = root.getByRole('button', { name: 'Remove' });
  }

  async addToCart(): Promise<void> {
    await this.addButton.click();
  }

  async remove(): Promise<void> {
    await this.removeButton.click();
  }
}
