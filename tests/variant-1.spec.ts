import { test, expect } from './fixtures';

test.describe('Сортування каталогу — варіант 1', () => {
  test('сортування за спаданням ціни (hilo) впорядковує товари', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('hilo');

    const prices = await inventoryPage.prices();

    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('сортування за назвою від Z до A визначає крайні елементи', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('za');

    const names = await inventoryPage.productNames();
    const expected = [...names].sort((a, b) =>
      b.localeCompare(a, 'en', { sensitivity: 'base' }),
    );

    expect(names).toHaveLength(6);
    await expect(inventoryPage.firstProductName).toHaveText(expected[0]);
    await expect(inventoryPage.lastProductName).toHaveText(expected[expected.length - 1]);
  });
});
