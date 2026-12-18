// Scenario 6 - Guest cart kept after login (Integration, Positive)
const { test, expect, blockAds } = require('../utils/fixtures');
const L = require('../locators');
const td = require('../utils/testData');
const h = require('../utils/helpers');
const { allureMeta } = require('../utils/allureMeta');

test('TC_IT01 - Products added before login remain in cart after login', { tag: ['@integration', '@positive', '@major'] }, async ({ page, browser }) => {
  await allureMeta({ scenario: 6, id: 'TC_IT01', feature: 'Cart ↔ Login', story: 'Guest cart kept after login',
    severity: 'Major', testType: 'Integration', scenarioType: 'Positive' });
  const u = td.existingUser;
  const p = td.products.menTshirt;

  await test.step("Precondition - empty the existing user's cart", async () => {
    const ctx = await browser.newContext({ baseURL: td.baseURL });   // separate browser session
    await blockAds(ctx);
    const pg = await ctx.newPage();
    await pg.goto('/login');
    await h.login(pg, u.email, u.password);
    await h.clearCart(pg);
    await ctx.close();
  });
  await test.step("TC_IT01_001 - Open the application, click 'Products', search and add to cart", async () => {
    await h.openHome(page);
    await page.click(L.header.products);
    await page.fill(L.products.searchInput, td.products.searchText);
    await page.click(L.products.searchButton);
    await expect(page.locator(L.products.searchedProductsTitle)).toBeVisible();
    await page.locator(L.products.addToCartById(p.id)).first().click();
    await expect(page.locator(L.products.modal)).toBeVisible();
    await page.click(L.products.modalContinue);
  });
  await test.step("TC_IT01_002 - Click 'Cart'", async () => {
    await page.click(L.header.cart);
    await expect(page.locator(L.cart.rowName(p.id))).toHaveText(p.name);
  });
  await test.step("TC_IT01_003 - Click 'Signup / Login' and login with valid credentials", async () => {
    await h.goToLogin(page);
    await h.login(page, u.email, u.password);
    await expect(page.locator(L.header.loggedInAs)).toContainText(u.name);
  });
  await test.step("TC_IT01_004 - Click 'Cart' again", async () => {
    await page.click(L.header.cart);
    await expect(page.locator(L.cart.rowName(p.id))).toHaveText(p.name);
  });
  await test.step('Clean up - empty cart', async () => {
    await h.clearCart(page);
  });
});
