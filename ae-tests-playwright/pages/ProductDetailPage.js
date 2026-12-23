// Product detail page actions
const { expect } = require('@playwright/test');
const L = require('../locators');

class ProductDetailPage {
  constructor(page) { this.page = page; }

  async setQuantity(qty) { await this.page.fill(L.productDetail.quantity, qty); }

  async addToCart() {
    await this.page.waitForLoadState('load');   // wait until the page's JavaScript is ready
    await this.page.click(L.productDetail.addToCart);
    await expect(this.page.locator(L.products.modal)).toBeVisible();
  }
}

module.exports = { ProductDetailPage };
