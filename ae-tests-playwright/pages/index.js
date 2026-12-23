// One import for all page classes:  const { LoginPage } = require('../pages');
module.exports = {
  ...require('./HomePage'),
  ...require('./HeaderPage'),
  ...require('./LoginPage'),
  ...require('./SignupPage'),
  ...require('./ProductsPage'),
  ...require('./ProductDetailPage'),
  ...require('./CartPage'),
  ...require('./CheckoutPage'),
  ...require('./PaymentPage'),
  ...require('./ContactPage'),
};
