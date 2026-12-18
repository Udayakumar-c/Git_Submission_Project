// Scenario 7 - Deleted account cannot login (Integration, Negative)
const { test, expect } = require('../utils/fixtures');
const L = require('../locators');
const td = require('../utils/testData');
const h = require('../utils/helpers');
const { allureMeta } = require('../utils/allureMeta');

test('TC_IT02 - Deleted account cannot login', { tag: ['@integration', '@negative', '@critical'] }, async ({ page }) => {
  await allureMeta({ scenario: 7, id: 'TC_IT02', feature: 'Delete Account ↔ Login', story: 'Deleted account cannot login',
    severity: 'Critical', testType: 'Integration', scenarioType: 'Negative' });
  const u = td.newUsers.tc07;
  const user = { name: u.name, email: td.uniqueEmail(u.emailPrefix), password: u.password };

  await test.step('TC_IT02_001 - Open the application and register a new user', async () => {
    await h.openHome(page);
    await h.registerUser(page, user, td.detailsFor('tc07'));
  });
  await test.step("TC_IT02_002 - Click 'Delete Account'", async () => {
    await page.click(L.header.deleteAccount);
    await expect(page.locator(L.signup.accountDeleted)).toHaveText(td.messages.accountDeleted, { ignoreCase: true });
    await page.click(L.signup.continueButton);
  });
  await test.step("TC_IT02_003 - Click 'Signup / Login' and login with the deleted account", async () => {
    await h.goToLogin(page);
    await h.login(page, user.email, user.password);
    await expect(page.locator(L.login.loginError)).toHaveText(td.messages.loginError);
    await expect(page.locator(L.header.loggedInAs)).toHaveCount(0);
  });
});
