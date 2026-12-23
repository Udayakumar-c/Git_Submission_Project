// Custom "test" with:
//  1. Google ads blocked (the site shows full-page ads that break clicks)
//  2. Page objects ready to use -> async ({ loginPage, cartPage }) => { ... }
//  3. Same API as @playwright/test -> use { test, expect } from here in every spec
const base = require('@playwright/test');
const pages = require('../pages');

const AD_HOSTS = /googlesyndication|doubleclick|googleadservices|adservice\.google|fundingchoicesmessages|googletagmanager|google-analytics|pagead2|adsbygoogle/i;

async function blockAds(target) {   // target = page or browser context
  await target.route('**/*', (route) =>
    AD_HOSTS.test(route.request().url()) ? route.abort() : route.continue()
  );
}

const test = base.test.extend({
  page: async ({ page }, use) => {
    await blockAds(page);
    await use(page);
  },

  homePage: async ({ page }, use) => { await use(new pages.HomePage(page)); },
  headerPage: async ({ page }, use) => { await use(new pages.HeaderPage(page)); },
  loginPage: async ({ page }, use) => { await use(new pages.LoginPage(page)); },
  signupPage: async ({ page }, use) => { await use(new pages.SignupPage(page)); },
  productsPage: async ({ page }, use) => { await use(new pages.ProductsPage(page)); },
  productDetailPage: async ({ page }, use) => { await use(new pages.ProductDetailPage(page)); },
  cartPage: async ({ page }, use) => { await use(new pages.CartPage(page)); },
  checkoutPage: async ({ page }, use) => { await use(new pages.CheckoutPage(page)); },
  paymentPage: async ({ page }, use) => { await use(new pages.PaymentPage(page)); },
  contactPage: async ({ page }, use) => { await use(new pages.ContactPage(page)); },
});

module.exports = { test, expect: base.expect, blockAds };
