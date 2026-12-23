// Signup / Login page actions
const { expect } = require('@playwright/test');
const L = require('../locators');

class LoginPage {
  constructor(page) { this.page = page; }

  async open() { await this.page.goto('/login'); }

  async enterCredentials(email, password) {
    await this.page.fill(L.login.loginEmail, email);
    await this.page.fill(L.login.loginPassword, password);
  }

  async clickLogin() { await this.page.click(L.login.loginButton); }

  async login(email, password) {
    await this.enterCredentials(email, password);
    await this.clickLogin();
  }

  async startSignup(name, email) {
    await this.page.fill(L.login.signupName, name);
    await this.page.fill(L.login.signupEmail, email);
    await this.page.click(L.login.signupButton);
    await expect(this.page.locator(L.signup.heading)).toBeVisible();
  }
}

module.exports = { LoginPage };
