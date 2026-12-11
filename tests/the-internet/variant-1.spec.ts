import { test, expect } from '../fixtures';

test.describe('Лабораторна № 7, варіант 1: /add_remove_elements', () => {
  test('додавання п’яти елементів збільшує кількість після кожної операції',
    async ({ addRemovePage }) => {
      await expect(addRemovePage.deleteButtons).toHaveCount(0);

      for (let count = 1; count <= 5; count++) {
        await addRemovePage.addElement();
        await expect(addRemovePage.deleteButtons).toHaveCount(count);
      }
    });

  test('видалення двох елементів із п’яти зменшує кількість до трьох',
    async ({ addRemovePage }) => {
      for (let count = 1; count <= 5; count++) {
        await addRemovePage.addElement();
        await expect(addRemovePage.deleteButtons).toHaveCount(count);
      }

      await addRemovePage.deleteFirst();
      await expect(addRemovePage.deleteButtons).toHaveCount(4);

      await addRemovePage.deleteFirst();
      await expect(addRemovePage.deleteButtons).toHaveCount(3);
    });
});
