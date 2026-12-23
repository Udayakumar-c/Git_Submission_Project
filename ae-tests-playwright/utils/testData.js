// Reads test data from testData/testData.json
const data = require('../testData/testData.json');

// New email every run, e.g. test.user.1734512345678@gmail.com
const uniqueEmail = (prefix) => `${prefix}.${Date.now()}@gmail.com`;

// Full account details for a new user = default details + user-specific changes
const detailsFor = (key) => ({ ...data.accountDetails, ...(data.newUsers[key].details || {}) });

module.exports = { ...data, uniqueEmail, detailsFor };
