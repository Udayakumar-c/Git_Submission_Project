// Scenario 5 - Download invoice after order (E2E, Major, Medium)
const { test, expect } = require('../utils/fixtures');
const L = require('../locators');
const td = require('../utils/testData');
const h = require('../utils/helpers');
const { allureMeta } = require('../utils/allureMeta');
const { allure } = require('../utils/allureMeta');
const fs = require('fs');

test('TC_E2E05 - Download invoice after placing an order', { tag: ['@e2e', '@positive', '@major'] }, async ({ page }, testInfo) => {
  await allureMeta({ scenario: 5, id: 'TC_E2E05', feature: 'Order & Invoice', story: 'Download invoice after order',
    severity: 'Major', testType: 'E2E', scenarioType: 'Positive' });
  const u = td.existingUser;
  let download;

  await test.step('TC_E2E05_001 - Login with valid credentials', async () => {
    await h.openHome(page);
    await h.goToLogin(page);
    await h.login(page, u.email, u.password);
    await expect(page.locator(L.header.loggedInAs)).toContainText(u.name);
    await h.clearCart(page);
  });
  await test.step("TC_E2E05_002 - Add a product to cart and click 'View Cart'", async () => {
    await page.click(L.header.products);
    await h.addToCartAndViewCart(page, td.products.blueTop.id);
    await expect(page.locator(L.cart.rowName(td.products.blueTop.id))).toHaveText(td.products.blueTop.name);
  });
  await test.step("TC_E2E05_003 - Click 'Proceed To Checkout' and 'Place Order'", async () => {
    await page.click(L.cart.proceedToCheckout);
    await expect(page.locator(L.checkout.orderReview)).toBeVisible();
    await expect(page.locator(L.checkout.placeOrder)).toBeVisible();
    await page.click(L.checkout.placeOrder);
  });
  await test.step("TC_E2E05_004 - Enter card details and click 'Pay and Confirm Order'", async () => {
    await h.fillPaymentAndPay(page, td.card);
    await expect(page.locator(L.payment.orderPlaced)).toHaveText(td.messages.orderPlaced, { ignoreCase: true });
  });
  await test.step("TC_E2E05_005 - Click 'Download Invoice'", async () => {
    [download] = await Promise.all([
      page.waitForEvent('download'),
      page.click(L.payment.downloadInvoice),
    ]);
    expect(download.suggestedFilename()).toMatch(/invoice/i);
  });
  await test.step('TC_E2E05_006 - Save the invoice and check its content', async () => {
    const file = testInfo.outputPath(download.suggestedFilename());
    await download.saveAs(file);
    const text = fs.readFileSync(file, 'utf8');
    expect(text.length).toBeGreaterThan(0);
    await allure.attachment('invoice', text, 'text/plain');   // invoice visible in Allure
  });
});
