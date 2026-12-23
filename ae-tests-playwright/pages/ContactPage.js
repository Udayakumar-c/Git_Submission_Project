// Contact Us page actions
const path = require('path');
const L = require('../locators');

class ContactPage {
  constructor(page) { this.page = page; }

  async fillForm(c) {
    await this.page.fill(L.contact.name, c.name);
    await this.page.fill(L.contact.email, c.email);
    await this.page.fill(L.contact.subject, c.subject);
    await this.page.fill(L.contact.message, c.message);
  }

  async uploadFile(file) {
    await this.page.setInputFiles(L.contact.uploadFile, path.resolve(__dirname, '..', file));
  }

  async submit() {
    await this.page.waitForLoadState('load');   // wait until the page's JavaScript is ready
    this.page.once('dialog', (dialog) => dialog.accept());   // click OK on the alert
    await this.page.click(L.contact.submitButton);
  }
}

module.exports = { ContactPage };
