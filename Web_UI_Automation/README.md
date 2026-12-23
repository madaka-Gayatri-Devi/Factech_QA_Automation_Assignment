# Task 1: Web UI Automation (Playwright + TypeScript + POM)

Automated Web UI test suite for **SauceDemo** (`https://www.saucedemo.com`) built with **Playwright**, **TypeScript**, and the **Page Object Model (POM)** design pattern.

## Folder Structure

```text
Web_UI_Automation/
├── pages/
│   ├── BasePage.ts          # Shared navigation and title assertion helpers
│   ├── LoginPage.ts         # Login form, error banner, and dismissal actions
│   ├── ProductsPage.ts      # Inventory listing, add/remove cart, badge checks
│   ├── CartPage.ts          # Cart items verification, remove, continue/checkout
│   └── CheckoutPage.ts      # Customer info, validation, order summary, completion
├── tests/
│   ├── login.spec.ts        # WEB-001 to WEB-004
│   ├── products.spec.ts     # WEB-005 to WEB-007
│   ├── cart.spec.ts         # WEB-008 to WEB-010
│   ├── checkout.spec.ts     # WEB-011 to WEB-012
│   └── e2e-purchase.spec.ts # WEB-013 (full end-to-end purchase)
├── test-data/
│   └── testData.ts          # Typed credentials, products, messages, and routes
├── utils/
│   ├── env.ts               # Environment variable loader with demo defaults
│   └── helpers.ts           # Currency parsing and rounding helpers
├── .env.example
├── playwright.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

## Covered Scenarios

| ID | Spec File | Scenario |
| :--- | :--- | :--- |
| WEB-001 | `login.spec.ts` | Valid login & navigation to products page |
| WEB-002 | `login.spec.ts` | Invalid credentials error message |
| WEB-003 | `login.spec.ts` | Locked-out user error message |
| WEB-004 | `login.spec.ts` | Empty credentials validation & error dismissal |
| WEB-005 | `products.spec.ts` | Product listing displays valid names & prices |
| WEB-006 | `products.spec.ts` | Add a single product & verify cart badge count |
| WEB-007 | `products.spec.ts` | Add multiple products & verify cart badge count |
| WEB-008 | `cart.spec.ts` | Verify added products, price, and quantity in cart |
| WEB-009 | `cart.spec.ts` | Remove product from cart & verify updated count |
| WEB-010 | `cart.spec.ts` | Continue shopping returns to products page |
| WEB-011 | `checkout.spec.ts` | Mandatory field validation (First Name, Last Name, Postal Code) |
| WEB-012 | `checkout.spec.ts` | Order summary items, subtotal, tax, and total verification |
| WEB-013 | `e2e-purchase.spec.ts` | Complete E2E purchase & order confirmation message |

## Setup & Installation

```bash
cd Web_UI_Automation
npm install
npx playwright install
```

Optionally copy `.env.example` to `.env` to override the target URL or credentials.

## Execution Commands

```bash
# Run all tests on all configured browsers (Chromium, Firefox, WebKit)
npm test

# Run on Chromium only (faster local run)
npm run test:chromium

# Run in headed / interactive UI / debug mode
npm run test:headed
npm run test:ui
npm run test:debug

# Run individual spec files
npm run test:login
npm run test:products
npm run test:cart
npm run test:checkout
npm run test:e2e

# Type-check TypeScript without running tests
npm run typecheck
```

## HTML Report

Screenshots are automatically captured on test failure (`screenshot: 'only-on-failure'`), videos are retained on failure, and traces are collected on first retry.

```bash
npm run report
```

The report is generated in `playwright-report/` (excluded from Git via `.gitignore`).

## Troubleshooting

- **Missing browser executable**: Run `npx playwright install chromium` (or `npx playwright install` for all browsers).
- **Network or proxy errors**: Ensure `https://www.saucedemo.com` is reachable from your network.
- **Port already in use for HTML report**: Run `npx playwright show-report --port 9324`.
