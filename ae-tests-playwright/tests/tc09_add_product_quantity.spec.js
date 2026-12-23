// Scenario 9 - Add product to cart with quantity 4 (Functional, Positive)
const { test, expect } = require('../utils/fixtures');
const L = require('../locators');
const td = require('../utils/testData');
const { priceToNumber } = require('../utils/priceUtils');
const { allureMeta } = require('../utils/allureMeta');

test('TC_FT02 - Add product with quantity 4 and verify cart', { tag: ['@functional', '@positive', '@minor'] }, async ({ page, homePage, productsPage, productDetailPage }) => {
  await allureMeta({ scenario: 9, id: 'TC_FT02', feature: 'Cart', story: 'Add product to cart with quantity 4',
    severity: 'Minor', testType: 'Functional', scenarioType: 'Positive' });
  const p = td.products.blueTop;
  const qty = td.products.quantity;
  let name, price;

  await test.step("TC_FT02_001 - Open the application and click 'View Product'", async () => {
    await homePage.open();
    await homePage.viewProduct(p.id);
    await expect(page.locator(L.productDetail.name)).toHaveText(p.name);
    await expect(page.locator(L.productDetail.category)).toBeVisible();
    name = await page.locator(L.productDetail.name).innerText();
    price = await page.locator(L.productDetail.price).innerText();
  });
  await test.step('TC_FT02_002 - Set quantity to 4', async () => {
    await productDetailPage.setQuantity(qty);
    await expect(page.locator(L.productDetail.quantity)).toHaveValue(qty);
  });
  await test.step("Add to cart and click 'View Cart'", async () => {
    await productDetailPage.addToCart();
    await productsPage.viewCart();
  });
  await test.step('TC_FT02_003 - Verify product, price, quantity and total in cart', async () => {
    await expect(page.locator(L.cart.rowName(p.id))).toHaveText(name);
    await expect(page.locator(L.cart.rowCategory(p.id))).toBeVisible();
    await expect(page.locator(L.cart.rowPrice(p.id))).toHaveText(price);
    await expect(page.locator(L.cart.rowQuantity(p.id))).toHaveText(qty);
    const total = priceToNumber(await page.locator(L.cart.rowTotal(p.id)).innerText());
    expect(total).toBe(priceToNumber(price) * Number(qty));
  });
});
