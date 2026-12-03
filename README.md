# Sample Automation Framework

Lightweight web UI automation framework built with **Playwright**, **TypeScript**, and the **Page Object Model (POM)** targeting [SauceDemo](https://www.saucedemo.com/).

## Project Structure

```text
sample-automation/
├── .env.example              # Sample environment configuration
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts      # Playwright runner, reporters, and browser config
├── tsconfig.json
├── src/
│   ├── config/
│   │   └── env.ts            # Environment-based configuration loader
│   ├── data/
│   │   └── testData.ts       # Centralized test data and routes
│   ├── fixtures/
│   │   └── testFixtures.ts   # Custom Playwright fixtures (page objects & auth)
│   └── pages/
│       ├── BasePage.ts       # Shared base page helpers
│       ├── LoginPage.ts      # Login page object
│       ├── InventoryPage.ts  # Product listing page object
│       └── CartPage.ts       # Shopping cart page object
└── tests/
    ├── auth.spec.ts          # Authentication test cases
    └── inventory.spec.ts     # Inventory & cart test cases
```

## Implemented Test Cases

1. **Valid login** (`tests/auth.spec.ts`)
2. **Invalid login** (`tests/auth.spec.ts`)
3. **Locked-out user login** (`tests/auth.spec.ts`)
4. **Product listing validation** (`tests/inventory.spec.ts`)
5. **Adding a product to the cart** (`tests/inventory.spec.ts`)

> **Note:** Scenarios such as empty credential validation, product sorting, cart removal, checkout, and logout are intentionally left unimplemented for future expansion.

## Prerequisites

- **Node.js** 18+ (tested on Node 20)
- **npm** 9+
- Ubuntu Linux / GitHub Codespaces compatible (headless Chromium with `--no-sandbox` and `--disable-dev-shm-usage`)

## Setup

```bash
cd sample-automation
npm install
npx playwright install chromium
```

If running on a minimal Ubuntu container or GitHub Codespaces without system browser libraries, install Playwright system dependencies:

```bash
npx playwright install-deps chromium
```

Optionally copy `.env.example` to `.env` to override default settings:

```bash
cp .env.example .env
```

## Running Tests

Run the full test suite (headless Chromium):

```bash
npm test
```

Run a specific spec file:

```bash
npm run test:auth
npm run test:inventory
```

Run an individual test by title or line number:

```bash
npx playwright test -g "locked-out user login"
npx playwright test tests/auth.spec.ts:9
```

Run TypeScript type-checking:

```bash
npm run typecheck
```

## Reports & Failure Artifacts

After test execution, reports are generated under `reports/`:

- **HTML report:** `reports/html/index.html` (view with `npm run report`)
- **JSON report:** `reports/json/results.json`
- **JUnit XML report:** `reports/junit/results.xml`

On test failure, Playwright automatically captures **screenshots** (`only-on-failure`) and **traces** (`retain-on-failure`) in `test-results/`.

