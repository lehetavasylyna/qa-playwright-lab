import { test, expect } from '@playwright/test';
import { USERS } from './data';

/**
 * Експеримент із механізмом очікування (розділ 6 методички).
 * Запуск 10 разів: npx playwright test tests/waiting-experiment.spec.ts --repeat-each=10 --project=chromium
 */
test.describe('Експеримент із механізмом очікування', () => {
  test('експеримент: вхід із паузою 1000 мс', async ({ page }) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill(USERS.slow.username);
    await page.getByPlaceholder('Password').fill(USERS.slow.password);
    await page.getByRole('button', { name: 'Login' }).click();

    await page.waitForTimeout(1000);
    expect(await page.locator('.title').textContent()).toContain('Products');
  });

  test('експеримент: вхід з автоматичним очікуванням', async ({ page }) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill(USERS.slow.username);
    await page.getByPlaceholder('Password').fill(USERS.slow.password);
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByText('Products')).toBeVisible();
  });

  test('експеримент: вхід із паузою 5000 мс', async ({ page }) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill(USERS.slow.username);
    await page.getByPlaceholder('Password').fill(USERS.slow.password);
    await page.getByRole('button', { name: 'Login' }).click();

    await page.waitForTimeout(5000);
    expect(await page.locator('.title').textContent()).toContain('Products');
  });
});
