// Scenario 6 - Guest cart kept after login (Integration, Positive)
const { test, expect, blockAds } = require('../utils/fixtures');
const L = require('../locators');
const td = require('../utils/testData');
const { LoginPage, CartPage } = require('../pages');
const { allureMeta } = require('../utils/allureMeta');

test('TC_IT01 - Products added before login remain in cart after login', { tag: ['@integration', '@positive', '@major'] }, async ({ page, homePage, headerPage, loginPage, productsPage, cartPage, browser }) => {
  await allureMeta({ scenario: 6, id: 'TC_IT01', feature: 'Cart ↔ Login', story: 'Guest cart kept after login',
    severity: 'Major', testType: 'Integration', scenarioType: 'Positive' });
  const u = td.existingUser;
  const p = td.products.menTshirt;

  await test.step("Precondition - empty the existing user's cart", async () => {
    const ctx = await browser.newContext({ baseURL: td.baseURL });   // separate browser session
    await blockAds(ctx);
    const pg = await ctx.newPage();
    await new LoginPage(pg).open();
    await new LoginPage(pg).login(u.email, u.password);
    await new CartPage(pg).clearCart();
    await ctx.close();
  });
  await test.step("TC_IT01_001 - Open the application, click 'Products', search and add to cart", async () => {
    await homePage.open();
    await headerPage.goToProducts();
    await productsPage.search(td.products.searchText);
    await productsPage.addToCart(p.id);
    await productsPage.continueShopping();
  });
  await test.step("TC_IT01_002 - Click 'Cart'", async () => {
    await headerPage.goToCart();
    await expect(page.locator(L.cart.rowName(p.id))).toHaveText(p.name);
  });
  await test.step("TC_IT01_003 - Click 'Signup / Login' and login with valid credentials", async () => {
    await headerPage.goToLogin();
    await loginPage.login(u.email, u.password);
    await expect(page.locator(L.header.loggedInAs)).toContainText(u.name);
  });
  await test.step("TC_IT01_004 - Click 'Cart' again", async () => {
    await headerPage.goToCart();
    await expect(page.locator(L.cart.rowName(p.id))).toHaveText(p.name);
  });
  await test.step('Clean up - empty cart', async () => {
    await cartPage.clearCart();
  });
});
