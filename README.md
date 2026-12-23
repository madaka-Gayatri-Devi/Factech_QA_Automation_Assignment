# Factech QA Automation Assignment

Complete, modular QA Automation portfolio project developed for **Factech Automation Solutions Pvt. Ltd. (Kaizen CAFM QA Engineering)**. All four required deliverables live inside this single repository with clean separation of concerns, strict **TypeScript** typing, **Page Object Model (POM)** design, reusable service layers, environment-driven configuration, and structured manual test case traceability.

---

## Assignment Objectives

1. **Web UI Automation** — Automate login validation (valid, invalid, locked-out, empty), product catalog checks, shopping cart management, checkout form validation, and end-to-end purchase flow on [SauceDemo](https://www.saucedemo.com) using Playwright + TypeScript + POM.
2. **Mobile App Automation** — Set up a cross-platform Appium + WebdriverIO + TypeScript + POM framework for the public **SauceLabs Swag Labs Sample Mobile App** with environment-driven **Android (UiAutomator2)** and **iOS (XCUITest)** capabilities.
3. **API Automation** — Automate `POST /auth/login` (positive & negative), `GET /products`, and `POST /products/add` against [DummyJSON](https://dummyjson.com) using Playwright's **native `APIRequestContext`** (`request` fixture) and typed service classes (no Axios or Postman).
4. **Manual Test Cases** — Provide structured manual test cases in both Markdown and Excel (`.xlsx`), mapped 1-to-1 to all automated scenarios with `Actual Result` and `Status` left blank for manual execution.

---

## Technology Stack

| Area | Technology |
| :--- | :--- |
| Language | TypeScript 5.x (strict mode) |
| Web UI Automation | Playwright (`@playwright/test`) |
| Mobile Automation | Appium 2 + WebdriverIO v9 + Mocha |
| API Automation | Playwright Native `APIRequestContext` (`request` fixture) |
| Design Pattern | Page Object Model (POM) & API Service Layer |
| Reporting | Playwright HTML Reporter, WebdriverIO Spec Reporter |
| Config Management | `dotenv` + `.env.example` templates |
| Documentation | Markdown + Excel Workbook (`Complete_Manual_Test_Cases.xlsx`) |
| Version Control | Git & GitHub |

---

## Project Folder Structure

```text
Factech_QA_Automation_Assignment/
│
├── Web_UI_Automation/
│   ├── pages/
│   │   ├── BasePage.ts
│   │   ├── LoginPage.ts
│   │   ├── ProductsPage.ts
│   │   ├── CartPage.ts
│   │   └── CheckoutPage.ts
│   ├── tests/
│   │   ├── login.spec.ts
│   │   ├── products.spec.ts
│   │   ├── cart.spec.ts
│   │   ├── checkout.spec.ts
│   │   └── e2e-purchase.spec.ts
│   ├── test-data/
│   │   └── testData.ts
│   ├── utils/
│   │   ├── env.ts
│   │   └── helpers.ts
│   ├── .env.example
│   ├── playwright.config.ts
│   ├── tsconfig.json
│   ├── package.json
│   └── README.md
│
├── Mobile_App_Automation/
│   ├── config/
│   │   ├── env.config.ts
│   │   ├── android.capabilities.ts
│   │   └── ios.capabilities.ts
│   ├── pages/
│   │   ├── BasePage.ts
│   │   ├── LoginPage.ts
│   │   ├── ProductsPage.ts
│   │   └── CartPage.ts
│   ├── tests/
│   │   ├── app-launch.spec.ts
│   │   ├── login.spec.ts
│   │   ├── products.spec.ts
│   │   └── cart.spec.ts
│   ├── test-data/
│   │   └── mobileTestData.ts
│   ├── utils/
│   │   └── mobileHelpers.ts
│   ├── .env.example
│   ├── wdio.conf.ts
│   ├── tsconfig.json
│   ├── package.json
│   └── README.md
│
├── API_Automation/
│   ├── services/
│   │   ├── ApiClient.ts
│   │   ├── AuthService.ts
│   │   └── ProductsService.ts
│   ├── tests/
│   │   ├── auth.spec.ts
│   │   └── products.spec.ts
│   ├── test-data/
│   │   └── apiTestData.ts
│   ├── utils/
│   │   ├── env.ts
│   │   ├── types.ts
│   │   └── validators.ts
│   ├── .env.example
│   ├── playwright.config.ts
│   ├── tsconfig.json
│   ├── package.json
│   └── README.md
│
├── Manual_Test_Cases/
│   ├── Web_Test_Cases.md
│   ├── Mobile_Test_Cases.md
│   ├── API_Test_Cases.md
│   └── Complete_Manual_Test_Cases.xlsx
│
├── README.md
├── .gitignore
└── LICENSE
```

---

## Description of the Four Task Folders

### 1. `Web_UI_Automation/`
Playwright + TypeScript POM suite targeting `https://www.saucedemo.com`. Uses `data-test` locators (`testIdAttribute: 'data-test'`), zero hardcoded sleeps (`waitForTimeout`), strict web-first assertions, screenshots on failure, video retention on failure, trace on first retry, and HTML reporting. Covers `WEB-001` to `WEB-013`.

### 2. `Mobile_App_Automation/`
Appium 2 + WebdriverIO v9 + TypeScript POM suite targeting the SauceLabs Swag Labs Sample Mobile App. Uses cross-platform Accessibility IDs (`~test-...`) and environment-driven capabilities for **Android (`UiAutomator2`)** and **iOS (`XCUITest`)**. Covers `MOB-001` to `MOB-006`.

> **Honesty Note on Execution:** Mobile tests require an attached Android Emulator / physical device (or iOS Simulator on macOS/Xcode), Appium 2 server, and the downloaded app binary (`.apk` / `.app`). They are fully implemented and type-checked, and clearly documented as **not executed without device setup**.

### 3. `API_Automation/`
Playwright Native API Testing suite targeting `https://dummyjson.com` using `APIRequestContext` wrapped inside clean service classes (`ApiClient`, `AuthService`, `ProductsService`). Validates status codes, `accessToken`/`refreshToken` fields, error messages, product schema, and simulated product creation. Covers `API-001` to `API-004`.

### 4. `Manual_Test_Cases/`
Contains structured manual test cases mapped 1-to-1 to every automated scenario (23 total: 13 Web, 6 Mobile, 4 API) in both Markdown and a formatted multi-sheet Excel workbook (`Complete_Manual_Test_Cases.xlsx`) with a dynamic Summary sheet. `Actual Result` and `Status` columns are left blank for manual execution.

---

## Prerequisites

- **Node.js** v18 or higher (v20+ recommended)
- **npm** v9 or higher
- **Git**
- *(For Mobile tests only)* **Appium 2**, `uiautomator2` driver (Android SDK + AVD Emulator) or `xcuitest` driver (macOS + Xcode + iOS Simulator), and the SauceLabs sample app binary from [GitHub Releases](https://github.com/saucelabs/sample-app-mobile/releases).

---

## Installation Instructions

Install dependencies independently inside each task folder:

```bash
# Task 1: Web UI Automation
cd Web_UI_Automation
npm install
npx playwright install

# Task 2: Mobile App Automation
cd ../Mobile_App_Automation
npm install

# Task 3: API Automation
cd ../API_Automation
npm install
```

---

## Execution Commands

### Web UI Automation (`Web_UI_Automation/`)

```bash
cd Web_UI_Automation
npm run typecheck          # Type-check TypeScript
npm test                   # Run all specs on Chromium, Firefox, WebKit
npm run test:chromium      # Run all specs on Chromium only
npm run test:headed        # Run with visible browser
npm run test:ui            # Launch Playwright interactive UI mode
npm run test:login         # Run login tests only
npm run test:products      # Run product catalog tests only
npm run test:cart          # Run shopping cart tests only
npm run test:checkout      # Run checkout validation & summary tests
npm run test:e2e           # Run full end-to-end purchase flow
npm run report             # Open HTML report
```

### Mobile App Automation (`Mobile_App_Automation/`)

```bash
cd Mobile_App_Automation
npm run typecheck             # Type-check TypeScript (no device needed)
npm run appium:start          # Start Appium 2 server in a separate terminal
npm run test:android          # Run full Android (UiAutomator2) suite
npm run test:android:launch   # Run app launch test only
npm run test:android:login    # Run mobile login tests only
npm run test:android:products # Run mobile products tests only
npm run test:android:cart     # Run mobile cart test only
npm run test:ios              # Run full iOS (XCUITest) suite (macOS/Xcode)
```

See [Mobile_App_Automation/README.md](Mobile_App_Automation/README.md) for complete Android/iOS environment setup and troubleshooting.

### API Automation (`API_Automation/`)

```bash
cd API_Automation
npm run typecheck      # Type-check TypeScript
npm test               # Run all API tests
npm run test:auth      # Run login positive & negative API tests
npm run test:products  # Run GET /products & POST /products/add tests
npm run report         # Open HTML report
```

---

## Test Reporting Instructions

Both `Web_UI_Automation/` and `API_Automation/` generate Playwright HTML reports automatically after every run:

- Output directory: `playwright-report/` (excluded from Git via `.gitignore`)
- Open the report: `npm run report` (or `npx playwright show-report`)
- Failure artifacts (Web UI): screenshots (`only-on-failure`), videos (`retain-on-failure`), and traces (`on-first-retry`) are stored in `test-results/`.

---

## Environment Configuration

Each automation project includes a `.env.example` template. Never commit `.env` files containing credentials or local machine paths — `.gitignore` automatically ignores them.

```bash
cp .env.example .env
```

Key configurable variables:
- **Web (`Web_UI_Automation/.env.example`)**: `BASE_URL`, `STANDARD_USER`, `LOCKED_OUT_USER`, `SAUCE_PASSWORD`
- **Mobile (`Mobile_App_Automation/.env.example`)**: `PLATFORM`, `APPIUM_HOST`, `APPIUM_PORT`, `START_APPIUM_SERVICE`, `ANDROID_DEVICE_NAME`, `ANDROID_PLATFORM_VERSION`, `ANDROID_APP_PATH`, `IOS_DEVICE_NAME`, `IOS_PLATFORM_VERSION`, `IOS_APP_PATH`, `MOBILE_USERNAME`, `MOBILE_PASSWORD`
- **API (`API_Automation/.env.example`)**: `API_BASE_URL`, `API_USERNAME`, `API_PASSWORD`

---

## GitHub Repository Setup & Internshala Submission

1. Create a **new Public repository** on GitHub (e.g., `Factech_QA_Automation_Assignment`) without initializing it with a README or `.gitignore`.
2. Initialize Git inside `Factech_QA_Automation_Assignment/` and push all files:

```bash
cd Factech_QA_Automation_Assignment
git init
git add .
git status   # Confirm node_modules, .env, reports, and APKs are ignored
git commit -m "Initial commit: Complete Factech QA Automation Assignment"
git branch -M main
git remote add origin https://github.com/<madaka-Gayatri-Devi>/Factech_QA_Automation_Assignment.git
git push -u origin main
```

3. Open the repository URL in an incognito browser tab to confirm it is **Public** and displays all four folders (`Web_UI_Automation`, `Mobile_App_Automation`, `API_Automation`, `Manual_Test_Cases`), `README.md`, `.gitignore`, and `LICENSE`.
4. Submit `https://github.com/<madaka-Gayatri-Devi>/Factech_QA_Automation_Assignment` through **Internshala**.

---

## License

This project is licensed under the [MIT License](LICENSE).
