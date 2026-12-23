// Scenario 7 - Deleted account cannot login (Integration, Negative)
const { test, expect } = require('../utils/fixtures');
const L = require('../locators');
const td = require('../utils/testData');
const { allureMeta } = require('../utils/allureMeta');

test('TC_IT02 - Deleted account cannot login', { tag: ['@integration', '@negative', '@critical'] }, async ({ page, homePage, headerPage, loginPage, signupPage }) => {
  await allureMeta({ scenario: 7, id: 'TC_IT02', feature: 'Delete Account ↔ Login', story: 'Deleted account cannot login',
    severity: 'Critical', testType: 'Integration', scenarioType: 'Negative' });
  const u = td.newUsers.tc07;
  const user = { name: u.name, email: td.uniqueEmail(u.emailPrefix), password: u.password };

  await test.step('TC_IT02_001 - Open the application and register a new user', async () => {
    await homePage.open();
    await signupPage.registerUser(user, td.detailsFor('tc07'));
  });
  await test.step("TC_IT02_002 - Click 'Delete Account'", async () => {
    await headerPage.deleteAccount();
    await expect(page.locator(L.signup.accountDeleted)).toHaveText(td.messages.accountDeleted, { ignoreCase: true });
    await signupPage.clickContinue();
  });
  await test.step("TC_IT02_003 - Click 'Signup / Login' and login with the deleted account", async () => {
    await headerPage.goToLogin();
    await loginPage.login(user.email, user.password);
    await expect(page.locator(L.login.loginError)).toHaveText(td.messages.loginError);
    await expect(page.locator(L.header.loggedInAs)).toHaveCount(0);
  });
});
