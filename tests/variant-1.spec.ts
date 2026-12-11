import { test, expect } from '@playwright/test';
import { USERS } from './data';

test.describe('Індивідуальне завдання — варіант 1', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill(USERS.standard.username);
    await page.getByPlaceholder('Password').fill(USERS.standard.password);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('сортування за спаданням ціни (hilo) впорядковує товари', async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]')
      .selectOption('hilo');

    const priceTexts = await page.locator('[data-test="inventory-item-price"]')
      .allTextContents();
    const prices = priceTexts.map((text) => Number(text.replace('$', '')));
    const expected = [...prices].sort((a, b) => b - a);

    expect(prices).toEqual(expected);
  });

  test('сортування за назвою від Z до A визначає правильні крайні елементи', async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]')
      .selectOption('za');

    const names = await page.locator('[data-test="inventory-item-name"]')
      .allTextContents();

    const expected = [...names].sort((a, b) =>
      b.localeCompare(a, 'en', { sensitivity: 'base' })
    );

    expect(names).toHaveLength(6);
    await expect(page.locator('[data-test="inventory-item-name"]').first())
      .toHaveText(expected[0]);
    await expect(page.locator('[data-test="inventory-item-name"]').last())
      .toHaveText(expected[expected.length - 1]);
  });
});
