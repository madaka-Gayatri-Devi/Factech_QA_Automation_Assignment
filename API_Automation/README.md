# Task 3: API Automation (Playwright Native APIRequestContext)

Automated REST API test suite for **DummyJSON** (`https://dummyjson.com`) built exclusively with **Playwright's built-in `APIRequestContext` (`request` fixture)** and **TypeScript** service classes. No Axios, Postman, or external HTTP libraries are used.

## Folder Structure

```text
API_Automation/
├── services/
│   ├── ApiClient.ts        # Base wrapper around Playwright APIRequestContext
│   ├── AuthService.ts      # POST /auth/login helper
│   └── ProductsService.ts  # GET /products & POST /products/add helpers
├── tests/
│   ├── auth.spec.ts        # API-001 (positive login), API-002 (negative login)
│   └── products.spec.ts    # API-003 (get products), API-004 (add product)
├── test-data/
│   └── apiTestData.ts      # Endpoints, request payloads, expected messages
├── utils/
│   ├── env.ts              # Environment configuration loader
│   ├── types.ts            # TypeScript request/response interfaces
│   └── validators.ts       # Reusable JSON schema & field validators
├── .env.example
├── playwright.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

## Covered Scenarios

| ID | Method & Endpoint | Scenario | Expected Status |
| :--- | :--- | :--- | :--- |
| API-001 | `POST /auth/login` | Valid credentials login & token validation | `200 OK` |
| API-002 | `POST /auth/login` | Invalid credentials negative test | `400 Bad Request` |
| API-003 | `GET /products` | Retrieve product list & validate JSON schema | `200 OK` |
| API-004 | `POST /products/add` | Add product & verify returned product details | `201 Created` |

## Setup & Installation

```bash
cd API_Automation
npm install
```

Optionally copy `.env.example` to `.env` to override the API base URL or demo credentials.

## Execution Commands

```bash
# Run all API tests
npm test

# Run authentication tests only
npm run test:auth

# Run products tests only
npm run test:products

# Type-check TypeScript
npm run typecheck
```

## HTML Report

```bash
npm run report
```

Reports are written to `playwright-report/` (excluded from Git via `.gitignore`).

## Notes on DummyJSON Behavior

- `POST /auth/login` returns `accessToken` and `refreshToken` (DummyJSON v2 auth response format) along with user metadata.
- `POST /products/add` simulates resource creation on the server and returns a generated `id` along with echoed payload fields; it does not persist data permanently.
- Invalid login returns HTTP `400` with `{ "message": "Invalid credentials" }`.

## Troubleshooting

- **Network timeout / connection error**: Verify internet access to `https://dummyjson.com`.
- **Unexpected credentials failure**: DummyJSON rotates/updates demo users occasionally; confirm valid credentials at `https://dummyjson.com/users` and update `.env`.
