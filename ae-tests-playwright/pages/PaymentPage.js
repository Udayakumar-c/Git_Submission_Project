// Payment page + order placed page actions
const L = require('../locators');

class PaymentPage {
  constructor(page) { this.page = page; }

  async fillPaymentAndPay(card) {
    await this.page.fill(L.payment.nameOnCard, card.nameOnCard);
    await this.page.fill(L.payment.cardNumber, card.number);
    await this.page.fill(L.payment.cvc, card.cvc);
    await this.page.fill(L.payment.expiryMonth, card.expiryMonth);
    await this.page.fill(L.payment.expiryYear, card.expiryYear);
    await this.page.click(L.payment.payButton);
  }

  async downloadInvoice() {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.page.click(L.payment.downloadInvoice),
    ]);
    return download;
  }
}

module.exports = { PaymentPage };
