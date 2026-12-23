// Runs once before all tests.
// Makes sure the existing user (uday.kmr1@gmail.com) is registered,
// because scenarios 2, 4, 5, 6 and 8 log in with it.
// Uses API 7 (verifyLogin) and API 11 (createAccount).
const { request } = require('@playwright/test');
const td = require('../testData/testData.json');

module.exports = async () => {
  const api = await request.newContext({ baseURL: td.baseURL });
  const u = td.existingUser;
  const d = td.accountDetails;

  const check = await api.post('/api/verifyLogin', { form: { email: u.email, password: u.password } });
  const body = JSON.parse(await check.text());

  if (body.responseCode !== 200) {
    const res = await api.post('/api/createAccount', {
      form: {
        name: u.name, email: u.email, password: u.password, title: d.title,
        birth_date: d.day, birth_month: d.month, birth_year: d.year,
        firstname: d.firstName, lastname: d.lastName, company: d.company,
        address1: d.address, address2: d.address2, country: d.country,
        zipcode: d.zipcode, state: d.state, city: d.city, mobile_number: d.mobile,
      },
    });
    console.log('[global-setup] existing user created:', await res.text());
  } else {
    console.log('[global-setup] existing user already registered');
  }
  await api.dispose();
};
