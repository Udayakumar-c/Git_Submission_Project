// One import for all locators:  const L = require('../locators');  ->  L.login.loginEmail
module.exports = {
  header: require('./header'),
  home: require('./homePage'),
  login: require('./loginPage'),
  signup: require('./signupPage'),
  products: require('./productsPage'),
  productDetail: require('./productDetailPage'),
  cart: require('./cartPage'),
  checkout: require('./checkoutPage'),
  payment: require('./paymentPage'),
  contact: require('./contactPage'),
};
