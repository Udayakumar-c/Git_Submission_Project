// Top menu actions (same menu on every page)
const { expect } = require('@playwright/test');
const L = require('../locators');

class HeaderPage {
  constructor(page) { this.page = page; }

  async goToLogin() {
    await this.page.click(L.header.signupLogin);
    await expect(this.page.locator(L.login.loginHeading)).toBeVisible();
  }

  async goToProducts() { await this.page.click(L.header.products); }

  async goToCart() { await this.page.click(L.header.cart); }

  async goToContactUs() { await this.page.click(L.header.contactUs); }

  async deleteAccount() {
    await this.page.click(L.header.deleteAccount);
    await expect(this.page.locator(L.signup.accountDeleted)).toBeVisible();
  }
}

module.exports = { HeaderPage };
