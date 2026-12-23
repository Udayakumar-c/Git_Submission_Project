// Scenario 8 - Login with wrong password (Functional, Negative)
const { test, expect } = require('../utils/fixtures');
const L = require('../locators');
const td = require('../utils/testData');
const { allureMeta } = require('../utils/allureMeta');

test('TC_FT01 - Login with valid email and wrong password', { tag: ['@functional', '@negative', '@major'] }, async ({ page, homePage, headerPage, loginPage }) => {
  await allureMeta({ scenario: 8, id: 'TC_FT01', feature: 'Login', story: 'Login with wrong password',
    severity: 'Major', testType: 'Functional', scenarioType: 'Negative' });

  await test.step("TC_FT01_001 - Open the application and click 'Login'", async () => {
    await homePage.open();
    await headerPage.goToLogin();
  });
  await test.step('TC_FT01_002 - Enter valid email and wrong password', async () => {
    await loginPage.enterCredentials(td.existingUser.email, td.invalidLogin.wrongPassword);
    await expect(page.locator(L.login.loginEmail)).toHaveValue(td.existingUser.email);
  });
  await test.step("TC_FT01_003 - Click 'Login'", async () => {
    await loginPage.clickLogin();
    await expect(page.locator(L.login.loginError)).toHaveText(td.messages.loginError);
    await expect(page.locator(L.header.loggedInAs)).toHaveCount(0);
  });
});
