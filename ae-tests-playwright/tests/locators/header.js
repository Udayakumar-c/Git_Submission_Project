// Top menu (same on every page)
module.exports = {
  logo: 'img[alt="Website for automation practice"]',
  home: 'ul.navbar-nav a[href="/"]',
  products: 'ul.navbar-nav a[href="/products"]',
  cart: 'ul.navbar-nav a[href="/view_cart"]',
  signupLogin: 'ul.navbar-nav a[href="/login"]',
  logout: 'ul.navbar-nav a[href="/logout"]',
  deleteAccount: 'ul.navbar-nav a[href="/delete_account"]',
  contactUs: 'ul.navbar-nav a[href="/contact_us"]',
  loggedInAs: 'ul.navbar-nav a:has-text("Logged in as")',
};
