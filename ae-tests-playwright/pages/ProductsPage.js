// All Products / Searched Products page + "Added!" popup actions
const { expect } = require('@playwright/test');
const L = require('../locators');

class ProductsPage {
  constructor(page) { this.page = page; }

  async search(text) {
    await this.page.fill(L.products.searchInput, text);
    await this.page.click(L.products.searchButton);
    await expect(this.page.locator(L.products.searchedProductsTitle)).toBeVisible();
  }

  async addToCart(productId) {
    const btn = this.page.locator(L.products.addToCartById(productId)).first();
    await btn.scrollIntoViewIfNeeded();
    await this.page.waitForLoadState('load');   // wait until the page's JavaScript is ready
    await btn.click();
    await expect(this.page.locator(L.products.modal)).toBeVisible();
  }

  async continueShopping() { await this.page.click(L.products.modalContinue); }

  async viewCart() {
    await this.page.click(L.products.modalViewCart);
    await expect(this.page.locator(L.cart.cartTable)).toBeVisible();
  }

  async addToCartAndViewCart(productId) {
    await this.addToCart(productId);
    await this.viewCart();
  }
}

module.exports = { ProductsPage };
