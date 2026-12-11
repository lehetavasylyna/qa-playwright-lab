import { test, expect } from '@playwright/test';

test.describe('Індивідуальне завдання — варіант 1', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/add_remove_elements/');
  });

  test('додавання п’яти елементів збільшує кількість після кожної операції',
    async ({ page }) => {
      const addButton = page.getByRole('button', { name: 'Add Element' });
      const deleteButtons = page.getByRole('button', {
        name: 'Delete',
        exact: true,
      });

      // Початковий стан: жодного доданого елемента
      await expect(deleteButtons).toHaveCount(0);

      for (let count = 1; count <= 5; count++) {
        await addButton.click();
        await expect(deleteButtons).toHaveCount(count);
      }
    });

  test('видалення двох елементів із п’яти зменшує кількість до трьох',
    async ({ page }) => {
      const addButton = page.getByRole('button', { name: 'Add Element' });
      const deleteButtons = page.getByRole('button', {
        name: 'Delete',
        exact: true,
      });

      for (let count = 1; count <= 5; count++) {
        await addButton.click();
        await expect(deleteButtons).toHaveCount(count);
      }

      await deleteButtons.first().click();
      await expect(deleteButtons).toHaveCount(4);

      await deleteButtons.first().click();
      await expect(deleteButtons).toHaveCount(3);

      // Кнопка додавання залишається доступною після видалення
      await expect(addButton).toBeVisible();
    });
});
