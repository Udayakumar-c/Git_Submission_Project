# ae-tests — Playwright automation for automationexercise.com

Automates the 9 manual scenarios from `AutomationExercise_Test_Cases.xlsx`.

- **Test data** → `testData/testData.json` (JSON)
- **Pages** → `pages/*.js` (Page Object Model)
- **Locators** → `locators/*.js` (one file per page)
- **Reports** → Allure (`allure-report/`) + Playwright HTML (`playwright-report/`)

## Test Results
✅ 9/9 tests passed (Chromium) — E2E, Integration, Functional

### Allure Report – Overview
![Allure Overview](../Evidence/allure-01-overview.png)

### Allure Report – Test Steps
![Allure Suites](../Evidence/allure-02-suites-steps.png)

### Behaviors (Epic → Feature → Story)
![Allure Behaviors](../Evidence/allure-03-behaviors.png)

### Graphs
![Allure Graphs](../Evidence/allure-04-graphs.png)

### Timeline
![Allure Timeline](../Evidence/allure-05-timeline.png)

### Invoice Attachment (Scenario 5)
![Allure Invoice Attachment](../Evidence/allure-06-invoice-attachment.png)

### Playwright HTML Report
![Playwright Report](../Evidence/Playwright_Report_All_9_Passed.png)

### Jenkins Build – SUCCESS
![Jenkins Build](../Evidence/jenkins-build-success.png)

---

## Folder structure

```
ae-tests-playwright/
├── pages/                       # page classes = actions on each page
│   ├── index.js
│   ├── HomePage.js
│   ├── HeaderPage.js
│   ├── LoginPage.js
│   ├── SignupPage.js
│   ├── ProductsPage.js
│   ├── ProductDetailPage.js
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   ├── PaymentPage.js
│   ├── ContactPage.js
├── locators/                    # selectors only, one file per page
├── testData/
│   ├── testData.json            # ALL test data
│   └── sample.txt               # file for Contact Us upload
├── utils/
│   ├── fixtures.js              # blocks ads + creates page objects
│   ├── testData.js              # loads JSON + uniqueEmail()
│   ├── priceUtils.js            # "Rs. 500" -> 500
│   ├── allureMeta.js            # Allure labels
│   └── global-setup.js          # runs once: makes sure the existing user exists
├── tests/                       # ONLY spec files (tc01 ... tc09)
├── playwright.config.js
└── package.json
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
npx playwright test tests/tc08_login_wrong_password.spec.js   # one test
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

### Step 7 — Run in Jenkins (Windows)
1. Jenkins Dashboard → **New Item** → name `AutomationExercise-Playwright` → **Pipeline** → OK
2. In the **Pipeline** section, keep **Pipeline script** and paste:

```groovy
pipeline {
    agent any
    options {
        disableConcurrentBuilds()
        timeout(time: 30, unit: 'MINUTES')
    }
    stages {
        stage('Get code') {
            steps {
                git branch: 'main', url: 'https://github.com/Udayakumar-c/Git_Submission_Project.git'
            }
        }
        stage('Install') {
            steps {
                dir('ae-tests-playwright') {
                    bat 'npm ci'
                    bat 'npx playwright install chromium'
                }
            }
        }
        stage('Run tests') {
            steps {
                dir('ae-tests-playwright') {
                    bat 'npm run clean'
                    bat 'npm test'
                }
            }
        }
    }
    post {
        always {
            archiveArtifacts artifacts: 'ae-tests-playwright/playwright-report/**', allowEmptyArchive: true
        }
    }
}
```

3. **Save** → **Build Now** → open the build → **Console Output**
4. The HTML report is saved under **Build Artifacts** of each build

---

## Important notes
- **Existing user**: `global-setup.js` registers `uday.kmr1@gmail.com / Uday@123` by API if it does not exist.
- **New users** (scenarios 1, 3, 7) get a **unique email each run** (`uday.e2e.<time>@gmail.com`) and are deleted at the end,
  so tests can run again and again. Scenario 1 in Excel used uday.kmr1@gmail.com — that would clash with scenarios 2, 4, 5, 6, 8.
- **Cart** of the existing user is cleared at the start of scenarios 2, 5, 6.
- **workers: 1** — tests run one by one because they share one user account.
- **Ads**: Google ad pop-ups are blocked in `utils/fixtures.js` (they break clicks on this site).
- To change any data (email, card, product), edit **only** `testData/testData.json`.
- If the site changes a button, edit **only** the file in `locators/`.
