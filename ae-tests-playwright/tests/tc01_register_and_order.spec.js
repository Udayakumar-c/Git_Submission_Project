// Scenario 1 - Register new user and place an order (E2E, Critical, High)
const { test, expect } = require('../utils/fixtures');
const L = require('../locators');
const td = require('../utils/testData');
const { allureMeta } = require('../utils/allureMeta');

test('TC_E2E01 - Register a new user and place an order', { tag: ['@e2e', '@positive', '@critical'] }, async ({ page, homePage, headerPage, loginPage, signupPage, productsPage, cartPage, checkoutPage, paymentPage }) => {
  await allureMeta({ scenario: 1, id: 'TC_E2E01', feature: 'Register & Order', story: 'Register new user and place an order',
    severity: 'Critical', testType: 'E2E', scenarioType: 'Positive' });

  const u = td.newUsers.tc01;
  const user = { name: u.name, email: td.uniqueEmail(u.emailPrefix), password: u.password }; // new email every run
  const d = td.detailsFor('tc01');

  await test.step('TC_E2E01_001 - Open the application', async () => {
    await homePage.open();
  });
  await test.step("TC_E2E01_002 - Click 'Signup / Login'", async () => {
    await headerPage.goToLogin();
    await expect(page.locator(L.login.signupHeading)).toBeVisible();
  });
  await test.step("TC_E2E01_003 - Enter name and email, click 'Signup'", async () => {
    await loginPage.startSignup(user.name, user.email);
  });
  await test.step("TC_E2E01_004 - Fill account details and click 'Create Account'", async () => {
    await signupPage.fillAccountDetails(user.password, d);
    await expect(page.locator(L.signup.accountCreated)).toHaveText(td.messages.accountCreated, { ignoreCase: true });
  });
  await test.step("TC_E2E01_005 - Click 'Continue'", async () => {
    await signupPage.clickContinue();
    await expect(page.locator(L.header.loggedInAs)).toContainText(user.name);
  });
  await test.step("TC_E2E01_006 - Add product to cart and click 'View Cart'", async () => {
    await headerPage.goToProducts();
    await productsPage.addToCartAndViewCart(td.products.blueTop.id);
    await expect(page.locator(L.cart.rowName(td.products.blueTop.id))).toHaveText(td.products.blueTop.name);
  });
  await test.step("TC_E2E01_007 - Click 'Proceed To Checkout' and verify address", async () => {
    await cartPage.proceedToCheckout();
    await expect(page.locator(L.checkout.addrName)).toContainText(`${d.firstName} ${d.lastName}`);
    await expect(page.locator(L.checkout.addrLines).filter({ hasText: d.address })).toBeVisible();
    await expect(page.locator(L.checkout.addrCityStateZip)).toContainText(`${d.city} ${d.state} ${d.zipcode}`);
    await expect(page.locator(L.checkout.addrCountry)).toHaveText(d.country);
    await expect(page.locator(L.checkout.addrPhone)).toHaveText(d.mobile);
    await expect(page.locator(L.checkout.orderReview)).toContainText(td.products.blueTop.name);
  });
  await test.step("TC_E2E01_008 - Enter comment and click 'Place Order'", async () => {
    await checkoutPage.enterComment(td.order.comment);
    await checkoutPage.placeOrder();
    await expect(page.locator(L.payment.cardNumber)).toBeVisible();
  });
  await test.step("TC_E2E01_009 - Enter card details and click 'Pay and Confirm Order'", async () => {
    await paymentPage.fillPaymentAndPay(td.card);
    await expect(page.locator(L.payment.orderPlaced)).toHaveText(td.messages.orderPlaced, { ignoreCase: true });
    await expect(page.locator(L.payment.orderConfirmedText)).toBeVisible();
  });
  await test.step('Clean up - delete the new account', async () => {
    await headerPage.deleteAccount();
  });
});
