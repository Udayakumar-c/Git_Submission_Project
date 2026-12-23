// Home page actions
const { expect } = require('@playwright/test');
const L = require('../locators');

class HomePage {
  constructor(page) { this.page = page; }

  async open() {
    await this.page.goto('/');
    await expect(this.page.locator(L.home.slider)).toBeVisible();
  }

  async viewProduct(productId) {
    await this.page.locator(L.products.viewProductById(productId)).first().click();
  }
}

module.exports = { HomePage };
