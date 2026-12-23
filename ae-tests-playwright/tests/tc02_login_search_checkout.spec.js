// Scenario 2 - Login, search product and checkout (E2E, Critical, High)
const { test, expect } = require('../utils/fixtures');
const L = require('../locators');
const td = require('../utils/testData');
const { allureMeta } = require('../utils/allureMeta');

test("TC_E2E02 - Login with valid user, search 'Tshirt' and checkout", { tag: ['@e2e', '@positive', '@critical'] }, async ({ page, homePage, headerPage, loginPage, productsPage, cartPage, checkoutPage, paymentPage }) => {
  await allureMeta({ scenario: 2, id: 'TC_E2E02', feature: 'Search & Checkout', story: 'Login, search product and checkout',
    severity: 'Critical', testType: 'E2E', scenarioType: 'Positive' });
  const u = td.existingUser;
  const p = td.products.menTshirt;

  await test.step("TC_E2E02_001 - Open the application and click 'Signup / Login'", async () => {
    await homePage.open();
    await headerPage.goToLogin();
  });
  await test.step("TC_E2E02_002 - Enter valid email and password, click 'Login'", async () => {
    await loginPage.login(u.email, u.password);
    await expect(page.locator(L.header.loggedInAs)).toContainText(u.name);
    await cartPage.clearCart();                       // start with an empty cart
  });
  await test.step("TC_E2E02_003 - Click 'Products'", async () => {
    await headerPage.goToProducts();
    await expect(page.locator(L.products.allProductsTitle)).toBeVisible();
  });
  await test.step('TC_E2E02_004 - Enter search text and click search icon', async () => {
    await productsPage.search(td.products.searchText);
    const names = await page.locator(L.products.productNames).allTextContents();
    expect(names.length).toBeGreaterThan(0);
    const pattern = new RegExp(td.products.searchPattern, 'i');
    for (const n of names) expect(n, 'every result should be a T-shirt').toMatch(pattern);
  });
  await test.step("TC_E2E02_005 - Add searched product to cart, then 'View Cart'", async () => {
    await productsPage.addToCartAndViewCart(p.id);
    await expect(page.locator(L.cart.rowName(p.id))).toHaveText(p.name);
  });
  await test.step("TC_E2E02_006 - Click 'Proceed To Checkout' and 'Place Order'", async () => {
    await cartPage.proceedToCheckout();
    await expect(page.locator(L.checkout.deliveryAddress)).toBeVisible();
    await checkoutPage.placeOrder();
    await expect(page.locator(L.payment.cardNumber)).toBeVisible();
  });
  await test.step("TC_E2E02_007 - Enter card details and click 'Pay and Confirm Order'", async () => {
    await paymentPage.fillPaymentAndPay(td.card);
    await expect(page.locator(L.payment.orderPlaced)).toHaveText(td.messages.orderPlaced, { ignoreCase: true });
  });
});
