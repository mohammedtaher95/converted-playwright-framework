# Converted Playwright Framework

TypeScript and Playwright test framework for the Automation Exercise UI flows
converted from the AIM Tech Java Selenium project.

## Requirements

- Node.js 20.19+ or 22.13+
- Corepack and Yarn 4.19.0

## Setup

```bash
corepack enable
yarn install --immutable
yarn playwright install chromium
```

The environment-specific scripts load `BASE_URL` and `ENVIRONMENT` from
`.env.Dev`, `.env.Preprod`, or `.env.Prod`. These files use env-cmd JSON
profiles; keep the profile names consistent with the script configuration.
All three profiles currently target the public
[Automation Exercise](https://automationexercise.com) practice site.
`.env.example` contains a safe Development profile template.

## Run tests

Use an environment-specific script so Playwright receives a `BASE_URL`:

```bash
yarn e2eDev
yarn e2ePreprod
yarn e2eProd
```

Run a tagged suite:

```bash
yarn e2eDev --grep "@Products"
yarn e2eDev --grep "@UserLifecycle"
```

The product test compares the first product's name and price on the products
list and details pages. The user lifecycle test creates an account, logs out,
logs in again, and deletes the account.

Other Playwright commands:

```bash
yarn e2e                         # Chromium tests; BASE_URL must already be set
yarn e2eAPI                      # All tests across configured browser projects
yarn e2eUI                       # Playwright UI mode in Chromium
yarn playwright test --list      # List discovered tests
```

## Project layout

- `pages/` — typed page objects and Playwright locators.
- `tests/` — UI test suites and scenarios.
- `fixtures/` — reusable test fixtures (when needed).
- `playwright.config.ts` — test discovery, browser projects, base URL, timeouts,
  and reporters.
- `.env.*` — non-secret env-cmd profiles for the supported environments.
- `Jenkinsfile` — CI pipeline with environment and test-filter parameters.

## Quality checks and hooks

```bash
yarn lint
yarn prettier
yarn typecheck
yarn pre-commit
```

Husky runs lint and formatting checks before commits. Commit messages are
validated against the conventional commit rules. If hooks are not installed
after cloning, run:

```bash
yarn prepare
```

## Reports

Playwright writes HTML, custom HTML, JSON, and JUnit reports under
`playwright-report/` and `test-results/`. These generated files are ignored by
Git; Jenkins archives them after test runs.
