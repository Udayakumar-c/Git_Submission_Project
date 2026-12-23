// Checkout page actions
const L = require('../locators');

class CheckoutPage {
  constructor(page) { this.page = page; }

  async enterComment(text) { await this.page.fill(L.checkout.comment, text); }

  async placeOrder() { await this.page.click(L.checkout.placeOrder); }
}

module.exports = { CheckoutPage };
