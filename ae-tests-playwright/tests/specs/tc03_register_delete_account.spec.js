// Scenario 3 - Register user and delete account (E2E, Major, Medium)
const { test, expect } = require('../utils/fixtures');
const L = require('../locators');
const td = require('../utils/testData');
const h = require('../utils/helpers');
const { allureMeta } = require('../utils/allureMeta');

test('TC_E2E03 - Register a new user and delete the account', { tag: ['@e2e', '@positive', '@major'] }, async ({ page }) => {
  await allureMeta({ scenario: 3, id: 'TC_E2E03', feature: 'User Account', story: 'Register user and delete account',
    severity: 'Major', testType: 'E2E', scenarioType: 'Positive' });
  const u = td.newUsers.tc03;
  const user = { name: u.name, email: td.uniqueEmail(u.emailPrefix), password: u.password };

  await test.step("TC_E2E03_001 - Open the application and click 'Signup / Login'", async () => {
    await h.openHome(page);
    await h.goToLogin(page);
  });
  await test.step("TC_E2E03_002 - Enter name and new email, click 'Signup'", async () => {
    await h.startSignup(page, user.name, user.email);
  });
  await test.step("TC_E2E03_003 - Fill account details and click 'Create Account'", async () => {
    await h.fillAccountDetails(page, user.password, td.detailsFor('tc03'));
    await expect(page.locator(L.signup.accountCreated)).toHaveText(td.messages.accountCreated, { ignoreCase: true });
  });
  await test.step("TC_E2E03_004 - Click 'Continue'", async () => {
    await page.click(L.signup.continueButton);
    await expect(page.locator(L.header.loggedInAs)).toContainText(user.name);
  });
  await test.step("TC_E2E03_005 - Click 'Delete Account'", async () => {
    await page.click(L.header.deleteAccount);
    await expect(page.locator(L.signup.accountDeleted)).toHaveText(td.messages.accountDeleted, { ignoreCase: true });
    await page.click(L.signup.continueButton);
    await expect(page.locator(L.header.loggedInAs)).toHaveCount(0);   // logged out
  });
});
