// "Enter Account Information" page + account created / deleted pages
const { expect } = require('@playwright/test');
const L = require('../locators');
const { HeaderPage } = require('./HeaderPage');
const { LoginPage } = require('./LoginPage');

class SignupPage {
  constructor(page) { this.page = page; }

  async fillAccountDetails(password, d) {
    const page = this.page;
    await page.check(d.title === 'Mrs' ? L.signup.titleMrs : L.signup.titleMr);
    await page.fill(L.signup.password, password);
    await page.selectOption(L.signup.day, d.day);
    await page.selectOption(L.signup.month, d.month);
    await page.selectOption(L.signup.year, d.year);
    await page.fill(L.signup.firstName, d.firstName);
    await page.fill(L.signup.lastName, d.lastName);
    await page.fill(L.signup.company, d.company);
    await page.fill(L.signup.address, d.address);
    await page.fill(L.signup.address2, d.address2);
    await page.selectOption(L.signup.country, d.country);
    await page.fill(L.signup.state, d.state);
    await page.fill(L.signup.city, d.city);
    await page.fill(L.signup.zipcode, d.zipcode);
    await page.fill(L.signup.mobile, d.mobile);
    await page.click(L.signup.createAccountButton);
  }

  async clickContinue() { await this.page.click(L.signup.continueButton); }

  // Full flow: Signup/Login -> name+email -> details -> Account Created -> Continue
  async registerUser({ name, email, password }, details) {
    await new HeaderPage(this.page).goToLogin();
    await new LoginPage(this.page).startSignup(name, email);
    await this.fillAccountDetails(password, details);
    await expect(this.page.locator(L.signup.accountCreated)).toBeVisible();
    await this.clickContinue();
    await expect(this.page.locator(L.header.loggedInAs)).toContainText(name);
  }
}

module.exports = { SignupPage };
