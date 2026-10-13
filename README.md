# Playwright TypeScript Automation Starter Framework

A reusable, production-quality test automation starter built with **Playwright** and **TypeScript**. It demonstrates scalable UI and API testing architecture suitable for SaaS, FinTech, Web3, and general web applications.

Use this repository as a portfolio piece or clone it as the foundation for client freelance projects.

---

## Key Capabilities

- **Playwright + TypeScript** with strict typing
- **Multi-browser support** — Chromium, Firefox, WebKit
- **UI and API automation** in a single framework
- **Page Object Model** with reusable components
- **Custom fixtures** for dependency injection via Playwright
- **Environment configuration** with validation and typed config
- **CI/CD** via GitHub Actions
- **HTML + console reporting** with traces and screenshots on failure
- **Linting and formatting** — ESLint + Prettier
- **Test data management** via JSON files and utility helpers

---

## Architecture

```
playwright-typescript-starter/
├── src/
│   ├── api/           # API clients, models, response helpers
│   ├── config/        # Environment and test data loading
│   ├── fixtures/      # Custom Playwright test fixtures
│   ├── pages/         # Page Object Model classes
│   ├── components/    # Reusable UI component objects
│   ├── utils/         # Logger, data helpers, file I/O, retry
│   └── types/         # Shared TypeScript types
├── tests/
│   ├── ui/            # UI test specs
│   ├── api/           # API test specs
│   └── smoke/         # Minimal critical-path smoke tests
├── test-data/         # Static JSON test data
└── scripts/           # Utility scripts (env validation)
```

### Layer responsibilities

| Layer                  | Purpose                                                                |
| ---------------------- | ---------------------------------------------------------------------- |
| **Config**             | Loads and validates environment variables; exposes typed configuration |
| **Pages / Components** | Encapsulates UI locators and interactions; favors composition          |
| **API**                | Wraps `APIRequestContext` with typed clients and response validation   |
| **Fixtures**           | Wires page objects, API clients, and test data into Playwright tests   |
| **Tests**              | Arrange / Act / Assert specs — no business logic duplication           |
| **Utils**              | Cross-cutting helpers (logging, random data, file I/O)                 |

### Demo applications (replace for client projects)

| Layer     | Current demo target                                       |
| --------- | --------------------------------------------------------- |
| UI tests  | [Playwright TodoMVC](https://demo.playwright.dev/todomvc) |
| API tests | [JSONPlaceholder](https://jsonplaceholder.typicode.com)   |

These are **demonstration only**. Clone this repo and replace application-specific code for real projects.

---

## What to Replace for Client Projects

When starting a new client engagement, replace or extend:

| Area                 | Location                                                         |
| -------------------- | ---------------------------------------------------------------- |
| Page objects         | `src/pages/`                                                     |
| UI components        | `src/components/`                                                |
| API clients          | `src/api/clients/`                                               |
| API models           | `src/api/models/`                                                |
| Test data            | `test-data/`, `src/config/testData.ts`                           |
| Environment URLs     | `.env`, `.env.example`                                           |
| Authentication logic | `src/fixtures/testFixtures.ts`, `BaseApiClient.getAuthHeaders()` |
| Domain tests         | `tests/ui/`, `tests/api/`, `tests/smoke/`                        |

Keep reusable infrastructure (`BasePage`, `BaseApiClient`, utils, config layer, fixtures pattern) intact.

---

## Setup

### Prerequisites

- Node.js 20+
- npm 9+

### Installation

```bash
git clone <your-repo-url>
cd playwright-typescript-starter
npm install
npx playwright install
cp .env.example .env
npm test
```

---

## Running Tests

| Command                 | Description                             |
| ----------------------- | --------------------------------------- |
| `npm test`              | Run all tests (all browsers)            |
| `npm run test:ui`       | Run UI tests only                       |
| `npm run test:api`      | Run API tests only                      |
| `npm run test:smoke`    | Run smoke tests only                    |
| `npm run test:headed`   | Run with visible browser                |
| `npm run test:debug`    | Run in Playwright debug mode            |
| `npm run test:chromium` | Run Chromium project only               |
| `npm run test:firefox`  | Run Firefox project only                |
| `npm run test:webkit`   | Run WebKit project only                 |
| `npm run report`        | Open HTML report                        |
| `npm run lint`          | Run ESLint                              |
| `npm run format`        | Format code with Prettier               |
| `npm run format:check`  | Check formatting without writing        |
| `npm run typecheck`     | Run TypeScript compiler check           |
| `npm run validate-env`  | Validate required environment variables |

---

## Configuration

Copy `.env.example` to `.env` and adjust values:

```env
BASE_URL=https://demo.playwright.dev
API_BASE_URL=https://jsonplaceholder.typicode.com
TEST_ENV=local
HEADLESS=true
LOG_LEVEL=info
```

| Variable       | Required | Description                                        |
| -------------- | -------- | -------------------------------------------------- |
| `BASE_URL`     | Yes      | Application root URL; page objects navigate to routes (e.g. `/todomvc`) |
| `API_BASE_URL` | Yes      | API base URL                                       |
| `TEST_ENV`     | No       | `local`, `test`, or `staging` (default: `local`)   |
| `HEADLESS`     | No       | `true` or `false` (default: `true`)                |
| `LOG_LEVEL`    | No       | `debug`, `info`, `warn`, `error` (default: `info`) |

Optional auth placeholders (not used by demo tests):

```env
TEST_USER_EMAIL=demo-user@example.test
TEST_USER_PASSWORD=demo-password
```

The framework fails clearly at startup if required variables are missing.

---

## CI/CD

GitHub Actions workflow (`.github/workflows/playwright.yml`) runs on push and pull request:

1. Checkout code
2. Install Node.js (with npm cache)
3. `npm ci`
4. Install Playwright browsers
5. Validate environment
6. Typecheck
7. Lint
8. Run tests (Chromium in CI for speed)
9. Upload HTML report as artifact

### Passing secrets in CI

Never commit secrets. Use GitHub repository **Secrets** and **Variables**:

```yaml
env:
  BASE_URL: ${{ vars.BASE_URL }}
  API_BASE_URL: ${{ vars.API_BASE_URL }}
  TEST_USER_PASSWORD: ${{ secrets.TEST_USER_PASSWORD }}
```

Demo tests use public URLs and require no secrets.

---

## Design Decisions

| Decision                           | Rationale                                                     |
| ---------------------------------- | ------------------------------------------------------------- |
| **Playwright fixtures**            | Native dependency injection; scoped setup/teardown per test   |
| **Composition over inheritance**   | Components compose into pages; `BasePage` stays thin          |
| **No fixed waits**                 | Playwright auto-waiting and web-first assertions              |
| **Separated layers**               | UI, API, config, and data are independent and swappable       |
| **Typed configuration**            | Fail early with clear errors; no weakly typed env access      |
| **Secrets outside source**         | `.env` gitignored; `.env.example` documents safe placeholders |
| **Minimal custom logger**          | Lightweight wrapper without external logging dependencies     |
| **No generic click/fill wrappers** | Prefer Playwright locators directly in page objects           |

---

## Future Extensions

Not implemented yet, but the structure supports:

- Authentication state (`storageState`, global setup)
- Role-based users (admin, viewer, etc.)
- Database helpers and test data seeding
- Accessibility testing (`@axe-core/playwright`)
- Visual regression testing
- Docker containerization
- Cloud execution (GitHub Actions matrix, Playwright sharding)
- Test management tool integration

---

## Limitations

| Item | Notes |
|------|-------|
| **Demo targets** | TodoMVC and JSONPlaceholder are public demos — not production applications |
| **WebKit on macOS 14** | Playwright ships a frozen WebKit build on macOS 14 that may fail UI tests with `PushAPIEnabled` errors; Chromium and Firefox pass. GitHub Actions (Ubuntu) runs WebKit successfully |
| **JSONPlaceholder POST** | Creates are simulated — data is not persisted server-side |
| **Auth fixture** | `authenticatedUser` is a placeholder; real auth requires client-specific implementation |

---

MIT — use freely for portfolio and client projects.
