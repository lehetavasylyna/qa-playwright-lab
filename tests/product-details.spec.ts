import { test, expect } from './fixtures';

const PRODUCTS = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Onesie',
];

test.describe('Сторінка деталей товару', () => {
  for (const productName of PRODUCTS) {
    test(`дані картки «${productName}» збігаються з даними сторінки деталей`, async ({
      inventoryPage, productDetailsPage,
    }) => {
      const card = inventoryPage.product(productName);
      await expect(card.name).toHaveText(productName); // каталог відображено
      const expected = {
        price: await card.price.innerText(),
        description: await card.description.innerText(),
      };

      await card.open();

      const { details } = productDetailsPage;
      await expect(details.name).toHaveText(productName);
      await expect(details.price).toHaveText(expected.price);
      await expect(details.description).toHaveText(expected.description);
    });
  }

  test('кнопка на сторінці деталей додає товар до кошика', async ({
    inventoryPage, productDetailsPage,
  }) => {
    await inventoryPage.product('Sauce Labs Backpack').open();

    await productDetailsPage.details.addToCart();

    await expect(productDetailsPage.details.removeButton).toBeVisible();
    await expect(productDetailsPage.header.cartBadge).toHaveText('1');
  });
});
