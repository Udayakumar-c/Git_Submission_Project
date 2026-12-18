// Scenario 2 - Login, search product and checkout (E2E, Critical, High)
const { test, expect } = require('../utils/fixtures');
const L = require('../locators');
const td = require('../utils/testData');
const h = require('../utils/helpers');
const { allureMeta } = require('../utils/allureMeta');

test("TC_E2E02 - Login with valid user, search 'Tshirt' and checkout", { tag: ['@e2e', '@positive', '@critical'] }, async ({ page }) => {
  await allureMeta({ scenario: 2, id: 'TC_E2E02', feature: 'Search & Checkout', story: 'Login, search product and checkout',
    severity: 'Critical', testType: 'E2E', scenarioType: 'Positive' });
  const u = td.existingUser;
  const p = td.products.menTshirt;

  await test.step("TC_E2E02_001 - Open the application and click 'Signup / Login'", async () => {
    await h.openHome(page);
    await h.goToLogin(page);
  });
  await test.step("TC_E2E02_002 - Enter valid email and password, click 'Login'", async () => {
    await h.login(page, u.email, u.password);
    await expect(page.locator(L.header.loggedInAs)).toContainText(u.name);
    await h.clearCart(page);                       // start with an empty cart
  });
  await test.step("TC_E2E02_003 - Click 'Products'", async () => {
    await page.click(L.header.products);
    await expect(page.locator(L.products.allProductsTitle)).toBeVisible();
  });
  await test.step('TC_E2E02_004 - Enter search text and click search icon', async () => {
    await page.fill(L.products.searchInput, td.products.searchText);
    await page.click(L.products.searchButton);
    await expect(page.locator(L.products.searchedProductsTitle)).toBeVisible();
    const names = await page.locator(L.products.productNames).allTextContents();
    expect(names.length).toBeGreaterThan(0);
    const pattern = new RegExp(td.products.searchPattern, 'i');
    for (const n of names) expect(n, 'every result should be a T-shirt').toMatch(pattern);
  });
  await test.step("TC_E2E02_005 - Add searched product to cart, then 'View Cart'", async () => {
    await h.addToCartAndViewCart(page, p.id);
    await expect(page.locator(L.cart.rowName(p.id))).toHaveText(p.name);
  });
  await test.step("TC_E2E02_006 - Click 'Proceed To Checkout' and 'Place Order'", async () => {
    await page.click(L.cart.proceedToCheckout);
    await expect(page.locator(L.checkout.deliveryAddress)).toBeVisible();
    await page.click(L.checkout.placeOrder);
    await expect(page.locator(L.payment.cardNumber)).toBeVisible();
  });
  await test.step("TC_E2E02_007 - Enter card details and click 'Pay and Confirm Order'", async () => {
    await h.fillPaymentAndPay(page, td.card);
    await expect(page.locator(L.payment.orderPlaced)).toHaveText(td.messages.orderPlaced, { ignoreCase: true });
  });
});
