# ae-tests — Playwright automation for automationexercise.com

Automates the 9 manual scenarios from `AutomationExercise_Test_Cases.xlsx`.

- **Test data** → `tests/data/testData.json` (JSON)
- **Locators** → `tests/locators/*.js` (one file per page)
- **Reports** → Allure (`allure-report/`) + Playwright HTML (`playwright-report/`)

## Test Results
✅ 9/9 tests passed (Chromium) — E2E, Integration, Functional

### Allure Report – Overview
![Allure Overview](docs/screenshots/allure-01-overview.png)

### Allure Report – Test Steps
![Allure Suites](docs/screenshots/allure-02-suites-steps.png)

### Behaviors (Epic → Feature → Story)
![Allure Behaviors](docs/screenshots/allure-03-behaviors.png)

### Graphs
![Allure Graphs](docs/screenshots/allure-04-graphs.png)

### Timeline
![Allure Timeline](../Evidence/allure-05-timeline.png)

### Invoice Attachment (Scenario 5)
![Allure Invoice Attachment](../Evidence/allure-06-invoice-attachment.png)

### Playwright HTML Report
![Playwright Report](docs/screenshots/playwright-report-9-passed.png)
---

## Folder structure

```
ae-tests/
├── package.json                 # packages + npm scripts
├── playwright.config.js         # browser, timeouts, reporters (Allure + HTML)
├── .gitignore
├── README.md
└── tests/
    ├── global-setup.js          # runs once: makes sure uday.kmr1@gmail.com exists
    ├── data/
    │   └── testData.json        # ALL test data (users, card, products, messages)
    ├── files/
    │   └── sample.txt           # file for Contact Us upload
    ├── locators/
    │   ├── index.js             # const L = require('../locators')
    │   ├── header.js            # top menu
    │   ├── homePage.js
    │   ├── loginPage.js         # login + new user signup
    │   ├── signupPage.js        # Enter Account Information
    │   ├── productsPage.js      # all products, search, "Added!" popup
    │   ├── productDetailPage.js
    │   ├── cartPage.js
    │   ├── checkoutPage.js
    │   ├── paymentPage.js       # payment + order placed + invoice
    │   └── contactPage.js
    ├── utils/
    │   ├── fixtures.js          # custom test: blocks Google ads
    │   ├── testData.js          # loads JSON + uniqueEmail()
    │   ├── helpers.js           # login(), registerUser(), clearCart() ...
    │   └── allureMeta.js        # Allure labels from Excel columns
    └── specs/                   # 1 spec = 1 Excel scenario
        ├── tc01_register_and_order.spec.js
        ├── tc02_login_search_checkout.spec.js
        ├── tc03_register_delete_account.spec.js
        ├── tc04_contact_us_upload.spec.js
        ├── tc05_download_invoice.spec.js
        ├── tc06_guest_cart_after_login.spec.js
        ├── tc07_deleted_account_login.spec.js
        ├── tc08_login_wrong_password.spec.js
        └── tc09_add_product_quantity.spec.js
```

## Excel → spec mapping

| Scenario | Excel ID | Spec file | Type | Severity | Tags |
|---|---|---|---|---|---|
| 1 | TC_E2E01 | tc01_register_and_order | E2E | Critical | @e2e @positive |
| 2 | TC_E2E02 | tc02_login_search_checkout | E2E | Critical | @e2e @positive |
| 3 | TC_E2E03 | tc03_register_delete_account | E2E | Major | @e2e @positive |
| 4 | TC_E2E04 | tc04_contact_us_upload | E2E | Major | @e2e @positive |
| 5 | TC_E2E05 | tc05_download_invoice | E2E | Major | @e2e @positive |
| 6 | TC_IT01 | tc06_guest_cart_after_login | Integration | Major | @integration @positive |
| 7 | TC_IT02 | tc07_deleted_account_login | Integration | Critical | @integration @negative |
| 8 | TC_FT01 | tc08_login_wrong_password | Functional | Major | @functional @negative |
| 9 | TC_FT02 | tc09_add_product_quantity | Functional | Minor | @functional @positive |

Each Excel step (TC_E2E01_001, _002 …) is a `test.step()` with the same ID, so it shows as a step in Allure.

---

## Step-by-step setup (Windows)

### Step 1 — Install tools (one time)
1. **Node.js LTS** → https://nodejs.org → check: `node -v`
2. **Java JDK 17** (needed by Allure) → e.g. Eclipse Temurin → check: `java -version`
3. **VS Code extension**: "Playwright Test for VSCode" (Microsoft)

### Step 2 — Open the project
1. Unzip `ae-tests` (e.g. `C:\Users\<you>\Documents\Entri notes\Project\ae-tests-v2`)
2. VS Code → File → Open Folder → select `ae-tests`
3. Terminal → New Terminal (Command Prompt)

### Step 3 — Install packages and browser
```
npm install
npx playwright install chromium
```

### Step 4 — Run tests
```
npm test                      # all 9 tests (headless)
npm run test:headed           # see the browser
npx playwright test tests/specs/tc08_login_wrong_password.spec.js   # one test
npm run test:e2e              # only @e2e
npm run test:integration      # only @integration
npm run test:functional       # only @functional
npm run test:negative         # only @negative
```

### Step 5 — Allure report
```
npm run allure:generate       # allure-results -> allure-report
npm run allure:open           # opens report in browser
```
Shortcut (no saved report): `npm run allure:serve`

Fresh run: `npm run clean` then `npm test` then the 2 Allure commands.

Allure shows: Epic → Feature → Story, severity, tags (E2E / Integration / Functional, Positive / Negative),
each Excel step, screenshot + video + trace on failure, and the downloaded invoice (scenario 5).

### Step 6 — Playwright HTML report (optional)
```
npm run html:report
```

---

## Important notes
- **Existing user**: `global-setup.js` registers `uday.kmr1@gmail.com / Uday@123` by API if it does not exist.
- **New users** (scenarios 1, 3, 7) get a **unique email each run** (`uday.e2e.<time>@gmail.com`) and are deleted at the end,
  so tests can run again and again. Scenario 1 in Excel used uday.kmr1@gmail.com — that would clash with scenarios 2, 4, 5, 6, 8.
- **Cart** of the existing user is cleared at the start of scenarios 2, 5, 6.
- **workers: 1** — tests run one by one because they share one user account.
- **Ads**: Google ad pop-ups are blocked in `tests/utils/fixtures.js` (they break clicks on this site).
- To change any data (email, card, product), edit **only** `tests/data/testData.json`.
- If the site changes a button, edit **only** the file in `tests/locators/`.
