// Payment page + order placed page
module.exports = {
  nameOnCard: '[data-qa="name-on-card"]',
  cardNumber: '[data-qa="card-number"]',
  cvc: '[data-qa="cvc"]',
  expiryMonth: '[data-qa="expiry-month"]',
  expiryYear: '[data-qa="expiry-year"]',
  payButton: '[data-qa="pay-button"]',

  orderPlaced: '[data-qa="order-placed"]',
  orderConfirmedText: 'p:has-text("Congratulations! Your order has been confirmed!")',
  downloadInvoice: 'a:has-text("Download Invoice")',
  continueButton: '[data-qa="continue-button"]',
};
