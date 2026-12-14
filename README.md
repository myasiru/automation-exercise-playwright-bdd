# Enterprise Playwright + TypeScript + Cucumber BDD Test Automation Framework
[![Playwright BDD Test Automation CI](https://github.com/myasiru/automation-exercise-playwright-bdd/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/myasiru/automation-exercise-playwright-bdd/actions/workflows/ci.yml)

A production-ready, enterprise-grade Web UI Test Automation Framework built with **Playwright**, **TypeScript**, and **Cucumber BDD** (`@cucumber/cucumber`), designed for [AutomationExercise](https://automationexercise.com/).

---

## 🏛️ Framework Architecture & Design Patterns

This framework implements industry-standard design patterns for maintainability, scalability, and high test stability:

```
┌────────────────────────────────────────────────────────┐
│              Cucumber BDD Feature Files                │
│       (features/*.feature - Gherkin Syntax)            │
└──────────────────────────┬─────────────────────────────┘
                           │
                           ▼
┌────────────────────────────────────────────────────────┐
│                  Step Definitions                      │
│            (steps/*.ts - Glue Code)                    │
└──────────────────────────┬─────────────────────────────┘
                           │
                           ▼
┌────────────────────────────────────────────────────────┐
│             Central PageManager Registry               │
│               (globalPagesSetup.ts)                    │
└──────────────────────────┬─────────────────────────────┘
                           │
                           ▼
┌────────────────────────────────────────────────────────┐
│                  Page Object Model                     │
│  HomePage.ts  │  SignupLoginPage.ts  │  ProductsPage.ts│
└──────────────────────────┬─────────────────────────────┘
                           │ extends
                           ▼
┌────────────────────────────────────────────────────────┐
│                      BasePage                          │
│   (Reusable Playwright interactions, wait strategies,  │
│          scrolling, assertions, and utilities)         │
└──────────────────────────┬─────────────────────────────┘
                           │
                           ▼
┌────────────────────────────────────────────────────────┐
│               Global Hooks & Tracing                   │
│ (hooks/globalHooks.ts - Chromium/Firefox, Tracing,     │
│       Screenshots on failure, Ad-blocker route)        │
└────────────────────────────────────────────────────────┘
```

### Key Architectural Highlights:
1. **BasePage Inheritance Structure**:
   - `BasePage.ts` encapsulates Playwright element interaction wrappers (`clickElement`, `fillInput`, `clearAndFill`, `selectDropdown`, `hoverElement`), robust wait strategies (`waitForElement`, `waitForPageLoad`, `waitForNetworkIdle`), scroll helpers, and state verification methods.
   - All specific page classes (`HomePage.ts`, `SignupLoginPage.ts`, `ProductsPage.ts`) extend `BasePage.ts`.
2. **Page Object Model (POM) & Global Registry**:
   - Every target view has a dedicated page object isolating UI locators and actions from test logic.
   - `globalPagesSetup.ts` provides a `PageManager` that lazy-initializes and injects page instances cleanly into Cucumber step definitions without repetitive instantiation.
3. **Multi-Environment Configuration**:
   - A single `.env` file houses variables for `DEV`, `UAT`, and `PROD` environments.
   - `utilities/envConfig.ts` dynamically parses and selects configuration values based on the active `ENV` variable.
4. **Playwright Tracing & Failure Evidence**:
   - Tracing is automatically started in the `Before` hook.
   - Upon scenario completion or failure, trace `.zip` archives are saved to the `traces/` folder and full-page screenshots are saved to `screenshots/` on failure.
5. **Intrusive Ad-Blocking**:
   - An intelligent network route filter in `hooks/globalHooks.ts` intercepts and blocks ad networks (`googleads`, `doubleclick`, etc.) to prevent overlays from intercepting UI clicks on AutomationExercise.

---

## 📁 Exact Directory Structure

```
├── .github/
│   └── workflows/
│       └── ci.yml               # GitHub Actions CI pipeline for @smoke and @regression
├── features/                    # Cucumber Gherkin feature files
│   ├── home.feature             # 4 Home page scenarios (@home, @smoke, @regression)
│   ├── signup_login.feature     # 4 Login/Signup scenarios (@login, @smoke, @regression, Scenario Outline)
│   └── products.feature         # 4 Product catalog scenarios (@products, @smoke, @regression)
├── hooks/
│   └── globalHooks.ts           # Before/After hooks, browser context, tracing, ad-blocker
├── pages/                       # Page Object classes
│   ├── BasePage.ts              # Generic Playwright wrapper class
│   ├── HomePage.ts              # Slider, subscription, categories, recommended items
│   ├── SignupLoginPage.ts       # Login, registration, error validation
│   └── ProductsPage.ts          # Search, product details, brand/category filters, cart modal
├── steps/                       # Step definition implementations
│   ├── homeSteps.ts             # Steps for home.feature
│   ├── signupLoginSteps.ts      # Steps for signup_login.feature
│   └── productsSteps.ts         # Steps for products.feature
├── test_data/                   # Test data JSON fixtures
│   ├── loginData.json           # User credentials and login test cases
│   └── searchData.json          # Search queries, categories, and brand data
├── utilities/
│   └── envConfig.ts             # Dynamic multi-environment loader (DEV, UAT, PROD)
├── reports/                     # Test execution outputs
│   └── generateReport.js        # Script to generate Cucumber HTML reports
├── traces/                      # Playwright trace .zip output directory
├── screenshots/                 # Failure screenshots directory
├── .env                         # Single environment configuration file
├── .gitignore                   # Git ignore rules
├── globalPagesSetup.ts          # Central PageManager registry
├── cucumber.cjs                 # Cucumber configuration (CommonJS)
├── tsconfig.json                # TypeScript compiler configuration
├── package.json                 # Project scripts and dependencies
└── README.md                    # Comprehensive documentation
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: v18.x or v20.x or higher
- **npm**: v9.x or higher

### Installation
1. Clone the repository and navigate into the project directory:
   ```bash
   cd automation-exercise-playwright-bdd
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browser binaries and OS dependencies:
   ```bash
   npx playwright install --with-deps chromium
   ```
   *(Optionally install Firefox if you plan to test in Firefox: `npx playwright install firefox`)*

---

## ⚙️ Environment Configuration (.env Logic)

All environment settings reside in a single `.env` file at the root:

```ini
# Active Environment Selector (Options: DEV, UAT, PROD)
ENV=DEV

# Development Environment (DEV)
BASE_URL_DEV=https://automationexercise.com
USERNAME_DEV=test_dev_user@example.com
PASSWORD_DEV=Password123!

# User Acceptance Testing Environment (UAT)
BASE_URL_UAT=https://automationexercise.com
USERNAME_UAT=test_uat_user@example.com
PASSWORD_UAT=Password123!

# Production Environment (PROD)
BASE_URL_PROD=https://automationexercise.com
USERNAME_PROD=test_prod_user@example.com
PASSWORD_PROD=Password123!

# Global Browser Settings
BROWSER=chromium
HEADLESS=true
SLOW_MO=0
DEFAULT_TIMEOUT=30000
RETRY=2
```

### Switching Environments & Retry:
- Change `ENV` to the desired target (`DEV`, `UAT`, `PROD`).
- Set `RETRY=2` (default: 2) in `.env` to automatically rerun failed tests up to 2 times before marking them failed.
- `ENV=DEV` -> `utilities/envConfig.ts` will resolve `BASE_URL_DEV`, `USERNAME_DEV`, `PASSWORD_DEV`.
- `ENV=UAT` -> resolves `BASE_URL_UAT`, `USERNAME_UAT`, `PASSWORD_UAT`.
- `ENV=PROD` -> resolves `BASE_URL_PROD`, `USERNAME_PROD`, `PASSWORD_PROD`.

Alternatively, override via CLI:
```bash
# Windows PowerShell
$env:ENV="UAT"; npm run test:smoke

# Linux / macOS / Bash
ENV=UAT npm run test:smoke
```

---

## 🌐 Browser Configuration & Switching to Firefox

By default, the framework executes tests in **Chromium** (`BROWSER=chromium`).

### How to Enable Firefox:
In [hooks/globalHooks.ts](hooks/globalHooks.ts), uncomment the pre-written Firefox block and comment out the Chromium block:

```typescript
// 1. Uncomment this Firefox block:
browser = await firefox.launch({
  headless: envConfig.headless,
  slowMo: envConfig.slowMo,
  args: ['--width=1920', '--height=1080']
});

// 2. Comment out the Chromium block below it:
/*
browser = await chromium.launch({
  headless: envConfig.headless,
  slowMo: envConfig.slowMo,
  args: ['--disable-dev-shm-usage', '--no-sandbox', '--disable-gpu', '--start-maximized']
});
*/
```

Make sure the Firefox browser binary is installed:
```bash
npx playwright install firefox
```

---

## 🧪 Test Execution Commands

Run tests using npm scripts based on tags or test areas:

| Command | Description |
|---|---|
| `npm test` | Runs all 12 scenarios across all feature files |
| `npm run test:smoke` | Runs only `@smoke` tagged scenarios |
| `npm run test:regression` | Runs only `@regression` tagged scenarios |
| `npm run test:home` | Runs all 4 scenarios in `features/home.feature` |
| `npm run test:login` | Runs all 4 scenarios in `features/signup_login.feature` |
| `npm run test:products` | Runs all 4 scenarios in `features/products.feature` |

### Custom Tag Expressions:
You can pass any custom tag logic directly via `cucumber-js`:
```bash
# Run scenarios with both @smoke AND @products
npx cucumber-js --tags "@smoke and @products"

# Run scenarios that have @login but NOT @regression
npx cucumber-js --tags "@login and not @regression"
```

---

## 📊 Reporting & Playwright Tracing

### 1. Cucumber HTML Report
After test execution, generate a rich HTML report:
```bash
npm run report
```
The report is generated at `reports/cucumber-advanced-report.html`. Open it in any browser to see step-by-step timings, scenario statuses, attached failure screenshots, and trace paths.

### 2. Viewing Playwright Traces
Every scenario automatically saves a Playwright Trace `.zip` to the `traces/` folder (tagged with `PASSED` or `FAILED`).

Inspect the execution timeline, DOM snapshots, network requests, and console logs using the Playwright Trace Viewer:
```bash
# Open trace using the npm script shortcut:
npm run open:trace traces/<scenario_name>-FAILED-<timestamp>.zip

# Or using npx directly:
npx playwright show-trace traces/Verify_Homepage_launches_successfully_and_key_elements_are_visible-PASSED-1727118000000.zip
```

---

## 🤖 GitHub Actions CI/CD Pipeline

The framework includes a fully configured CI pipeline in `.github/workflows/ci.yml`.

### Pipeline Stages:
1. **`smoke-tests` Job**:
   - Triggers on push or PR to `main`/`master`.
   - Spins up `ubuntu-latest`, installs Node 20 & Playwright Chromium with dependencies.
   - Runs `npm run test:smoke`.
   - Generates HTML report and publishes artifacts:
     - `reports/` (Cucumber HTML Report)
     - `traces/` (Playwright Trace Archives)
     - `screenshots/` (Failure screenshots, if any)
2. **`regression-tests` Job**:
   - Runs upon successful completion of the smoke tests (or triggered manually via `workflow_dispatch`).
   - Runs `npm run test:regression`.
   - Generates and uploads full regression reports and traces.

---

## 🛡️ Best Practices & Guidelines
- **Always extend `BasePage`**: When adding new pages, inherit from `BasePage` to leverage automatic scrolling, waiting, and resilient element interactions.
- **Register new pages in `PageManager`**: Add new page getters to `globalPagesSetup.ts` so step definitions can access them through `getPageManager().yourNewPage`.
- **Keep Step Definitions Thin**: Step definitions should contain assertion verification and method calls on page objects without raw DOM selectors.
- **Maintain Ad Blocking**: Keep the route abort rules in `hooks/globalHooks.ts` intact when adding scenarios on pages with Google ad banners.
