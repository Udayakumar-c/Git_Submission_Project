// Cart page actions
const { expect } = require('@playwright/test');
const L = require('../locators');

class CartPage {
  constructor(page) { this.page = page; }

  async proceedToCheckout() { await this.page.click(L.cart.proceedToCheckout); }

  // Remove every product. Uses the same URL the 'X' button calls (/delete_cart/<id>),
  // so it does not depend on the button's JavaScript timing.
  async clearCart() {
    const page = this.page;
    for (let attempt = 1; attempt <= 3; attempt++) {
      await page.goto('/view_cart');
      const ids = await page.locator(L.cart.rows).evaluateAll(
        (rows) => rows.map((r) => r.id.replace('product-', ''))
      );
      if (ids.length === 0) break;
      for (const id of ids) await page.request.get(`/delete_cart/${id}`);
    }
    await page.goto('/view_cart');
    await expect(page.locator(L.cart.rows)).toHaveCount(0);
  }
}

module.exports = { CartPage };
