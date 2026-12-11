import { type Page, type Locator } from '@playwright/test';
import { ProductCard } from '../components/product-card.component';
import { Header } from '../components/header.component';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage {
  readonly header: Header;
  readonly cards: Locator;
  readonly firstProductName: Locator;
  readonly lastProductName: Locator;
  private readonly sort: Locator;
  private readonly names: Locator;
  private readonly priceLabels: Locator;

  constructor(private readonly page: Page) {
    this.header = new Header(page.locator('[data-test="primary-header"]'));
    this.cards = page.locator('[data-test="inventory-item"]');
    this.sort = page.locator('[data-test="product-sort-container"]');
    this.names = this.cards.locator('[data-test="inventory-item-name"]');
    this.priceLabels = this.cards.locator('[data-test="inventory-item-price"]');
    this.firstProductName = this.names.first();
    this.lastProductName = this.names.last();
  }

  async open(): Promise<void> {
    await this.page.goto('/inventory.html');
  }

  product(name: string): ProductCard {
    return new ProductCard(this.cards.filter({ hasText: name }));
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sort.selectOption(option);
  }

  async prices(): Promise<number[]> {
    // allTextContents() не очікує на дані, тому спершу чекаємо першу картку
    await this.cards.first().waitFor();
    const texts = await this.priceLabels.allTextContents();
    return texts.map((t) => Number(t.replace('$', '')));
  }

  async productNames(): Promise<string[]> {
    await this.cards.first().waitFor();
    return this.names.allTextContents();
  }
}
