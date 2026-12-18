// Re-usable actions used by many specs (keeps specs short and readable)
const { expect } = require('@playwright/test');
const L = require('../locators');

async function openHome(page) {
  await page.goto('/');
  await expect(page.locator(L.home.slider)).toBeVisible();
}

async function goToLogin(page) {
  await page.click(L.header.signupLogin);
  await expect(page.locator(L.login.loginHeading)).toBeVisible();
}

async function login(page, email, password) {
  await page.fill(L.login.loginEmail, email);
  await page.fill(L.login.loginPassword, password);
  await page.click(L.login.loginButton);
}

async function startSignup(page, name, email) {
  await page.fill(L.login.signupName, name);
  await page.fill(L.login.signupEmail, email);
  await page.click(L.login.signupButton);
  await expect(page.locator(L.signup.heading)).toBeVisible();
}

async function fillAccountDetails(page, password, d) {
  if (d.title === 'Mrs') await page.check(L.signup.titleMrs); else await page.check(L.signup.titleMr);
  await page.fill(L.signup.password, password);
  await page.selectOption(L.signup.day, d.day);
  await page.selectOption(L.signup.month, d.month);
  await page.selectOption(L.signup.year, d.year);
  await page.fill(L.signup.firstName, d.firstName);
  await page.fill(L.signup.lastName, d.lastName);
  await page.fill(L.signup.company, d.company);
  await page.fill(L.signup.address, d.address);
  await page.fill(L.signup.address2, d.address2);
  await page.selectOption(L.signup.country, d.country);
  await page.fill(L.signup.state, d.state);
  await page.fill(L.signup.city, d.city);
  await page.fill(L.signup.zipcode, d.zipcode);
  await page.fill(L.signup.mobile, d.mobile);
  await page.click(L.signup.createAccountButton);
}

// Full signup flow: Signup/Login -> name+email -> details -> Account Created -> Continue
async function registerUser(page, { name, email, password }, details) {
  await goToLogin(page);
  await startSignup(page, name, email);
  await fillAccountDetails(page, password, details);
  await expect(page.locator(L.signup.accountCreated)).toBeVisible();
  await page.click(L.signup.continueButton);
  await expect(page.locator(L.header.loggedInAs)).toContainText(name);
}

async function deleteAccount(page) {
  await page.click(L.header.deleteAccount);
  await expect(page.locator(L.signup.accountDeleted)).toBeVisible();
}

// Remove every product from the cart (keeps the shared user's cart clean)
// Uses the same URL the 'X' button calls (/delete_cart/<id>), with the browser's
// own login session, so it does not depend on the button's JavaScript timing.
async function clearCart(page) {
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

// Add product (by id) from a product list page, then go to the cart
async function addToCartAndViewCart(page, productId) {
  const btn = page.locator(L.products.addToCartById(productId)).first();
  await btn.scrollIntoViewIfNeeded();
  await btn.click();
  await expect(page.locator(L.products.modal)).toBeVisible();
  await page.click(L.products.modalViewCart);
  await expect(page.locator(L.cart.cartTable)).toBeVisible();
}

async function fillPaymentAndPay(page, card) {
  await page.fill(L.payment.nameOnCard, card.nameOnCard);
  await page.fill(L.payment.cardNumber, card.number);
  await page.fill(L.payment.cvc, card.cvc);
  await page.fill(L.payment.expiryMonth, card.expiryMonth);
  await page.fill(L.payment.expiryYear, card.expiryYear);
  await page.click(L.payment.payButton);
}

// "Rs. 500" -> 500   (takes the first number, ignores the dot in "Rs.")
const priceToNumber = (text) => {
  const m = String(text).replace(/,/g, '').match(/\d+(\.\d+)?/);
  return m ? Number(m[0]) : NaN;
};

module.exports = {
  openHome, goToLogin, login, startSignup, fillAccountDetails, registerUser,
  deleteAccount, clearCart, addToCartAndViewCart, fillPaymentAndPay, priceToNumber,
};
