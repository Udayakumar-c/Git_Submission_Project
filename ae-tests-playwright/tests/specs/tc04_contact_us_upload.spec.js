// Scenario 4 - Contact Us form with file upload (E2E, Major, Medium)
const { test, expect } = require('../utils/fixtures');
const L = require('../locators');
const td = require('../utils/testData');
const h = require('../utils/helpers');
const { allureMeta } = require('../utils/allureMeta');
const path = require('path');

test('TC_E2E04 - Submit Contact Us form with an attachment', { tag: ['@e2e', '@positive', '@major'] }, async ({ page }) => {
  await allureMeta({ scenario: 4, id: 'TC_E2E04', feature: 'Contact Us', story: 'Contact Us form with file upload',
    severity: 'Major', testType: 'E2E', scenarioType: 'Positive' });
  const c = td.contact;

  await test.step('Precondition - Login with existing user', async () => {
    await h.openHome(page);
    await h.goToLogin(page);
    await h.login(page, td.existingUser.email, td.existingUser.password);
    await expect(page.locator(L.header.loggedInAs)).toBeVisible();
  });
  await test.step("TC_E2E04_001 - Click 'Contact us'", async () => {
    await page.click(L.header.contactUs);
    await expect(page.locator(L.contact.getInTouch)).toBeVisible();
  });
  await test.step('TC_E2E04_002 - Enter name, email, subject and message', async () => {
    await page.fill(L.contact.name, c.name);
    await page.fill(L.contact.email, c.email);
    await page.fill(L.contact.subject, c.subject);
    await page.fill(L.contact.message, c.message);
    await expect(page.locator(L.contact.email)).toHaveValue(c.email);
  });
  await test.step('TC_E2E04_003 - Upload a file', async () => {
    await page.setInputFiles(L.contact.uploadFile, path.resolve(c.file));
    await expect(page.locator(L.contact.uploadFile)).toHaveValue(/sample\.txt$/);
  });
  await test.step("TC_E2E04_004 - Click 'Submit', then 'OK' on alert", async () => {
    page.once('dialog', (dialog) => dialog.accept());
    await page.click(L.contact.submitButton);
    await expect(page.locator(L.contact.successMessage)).toHaveText(td.messages.contactSuccess);
  });
});
