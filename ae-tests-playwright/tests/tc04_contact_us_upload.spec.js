// Scenario 4 - Contact Us form with file upload (E2E, Major, Medium)
const { test, expect } = require('../utils/fixtures');
const L = require('../locators');
const td = require('../utils/testData');
const { allureMeta } = require('../utils/allureMeta');

test('TC_E2E04 - Submit Contact Us form with an attachment', { tag: ['@e2e', '@positive', '@major'] }, async ({ page, homePage, headerPage, loginPage, contactPage }) => {
  await allureMeta({ scenario: 4, id: 'TC_E2E04', feature: 'Contact Us', story: 'Contact Us form with file upload',
    severity: 'Major', testType: 'E2E', scenarioType: 'Positive' });
  const c = td.contact;

  await test.step('Precondition - Login with existing user', async () => {
    await homePage.open();
    await headerPage.goToLogin();
    await loginPage.login(td.existingUser.email, td.existingUser.password);
    await expect(page.locator(L.header.loggedInAs)).toBeVisible();
  });
  await test.step("TC_E2E04_001 - Click 'Contact us'", async () => {
    await headerPage.goToContactUs();
    await expect(page.locator(L.contact.getInTouch)).toBeVisible();
  });
  await test.step('TC_E2E04_002 - Enter name, email, subject and message', async () => {
    await contactPage.fillForm(c);
    await expect(page.locator(L.contact.email)).toHaveValue(c.email);
  });
  await test.step('TC_E2E04_003 - Upload a file', async () => {
    await contactPage.uploadFile(c.file);
    await expect(page.locator(L.contact.uploadFile)).toHaveValue(/sample\.txt$/);
  });
  await test.step("TC_E2E04_004 - Click 'Submit', then 'OK' on alert", async () => {
    await contactPage.submit();
    await expect(page.locator(L.contact.successMessage)).toHaveText(td.messages.contactSuccess);
  });
});
