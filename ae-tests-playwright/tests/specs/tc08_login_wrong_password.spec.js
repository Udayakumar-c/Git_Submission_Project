// Scenario 8 - Login with wrong password (Functional, Negative)
const { test, expect } = require('../utils/fixtures');
const L = require('../locators');
const td = require('../utils/testData');
const h = require('../utils/helpers');
const { allureMeta } = require('../utils/allureMeta');

test('TC_FT01 - Login with valid email and wrong password', { tag: ['@functional', '@negative', '@major'] }, async ({ page }) => {
  await allureMeta({ scenario: 8, id: 'TC_FT01', feature: 'Login', story: 'Login with wrong password',
    severity: 'Major', testType: 'Functional', scenarioType: 'Negative' });

  await test.step("TC_FT01_001 - Open the application and click 'Login'", async () => {
    await h.openHome(page);
    await h.goToLogin(page);
  });
  await test.step('TC_FT01_002 - Enter valid email and wrong password', async () => {
    await page.fill(L.login.loginEmail, td.existingUser.email);
    await page.fill(L.login.loginPassword, td.invalidLogin.wrongPassword);
    await expect(page.locator(L.login.loginEmail)).toHaveValue(td.existingUser.email);
  });
  await test.step("TC_FT01_003 - Click 'Login'", async () => {
    await page.click(L.login.loginButton);
    await expect(page.locator(L.login.loginError)).toHaveText(td.messages.loginError);
    await expect(page.locator(L.header.loggedInAs)).toHaveCount(0);
  });
});
