import { test, expect } from './fixtures';
import { USERS } from './data';

test.describe('Користувач із штучними затримками', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('вхід під performance_glitch_user з автоматичним очікуванням', async ({ loginPage, page }) => {
    await loginPage.open();
    await loginPage.loginAs(USERS.slow.username, USERS.slow.password);

    await expect(page).toHaveURL(/inventory\.html/);
  });
});
