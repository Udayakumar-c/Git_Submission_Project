// Custom "test" with:
//  1. Google ads blocked (the site shows full-page ads that break clicks)
//  2. Same API as @playwright/test -> use { test, expect } from here in every spec
const base = require('@playwright/test');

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
});

module.exports = { test, expect: base.expect, blockAds };
