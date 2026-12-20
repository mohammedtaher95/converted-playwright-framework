# Java Selenium to TypeScript Playwright Framework Conversion

## Why

The AIM Tech Selenium project is implemented as Java/TestNG page objects that preserve the Automation Exercise UI flows, but the Playwright target project already provides a TypeScript, Playwright, and CI-ready foundation. A conversion is needed so the existing registration, login, logout, account deletion, and product behavior can run consistently in TypeScript Playwright without retaining Selenium waits or locator patterns.

## What

Create a complete Playwright TypeScript implementation in `D:\Work-Development\02_Code\Automation\converted-playwright-framework` for the relevant UI business flows in `D:\Work-Development\02_Code\Automation\AIMTechAutomationPlayground`.

The implementation must:

- Convert the Java page objects under `AIMTechAutomationPlayground/src/main/java/pages` into TypeScript Playwright page classes under `aim-playwright/pages`.
- Convert the relevant Java UI tests under `AIMTechAutomationPlayground/src/test/java/automationExerciseTests` into Playwright spec files under `aim-playwright/tests`.
- Preserve the existing business logic and stateful ordering:
  - create an account;
  - verify account creation;
  - continue to the home page and verify logged-in state;
  - log out and verify the login page;
  - log back in with the generated account credentials;
  - delete the account and verify logged-out state;
  - verify the first product name and price on the products and product details pages.
- Replace Selenium explicit waits with Playwright auto-waiting and web assertions.
- Replace Selenium locators with stable Playwright locators. Prefer `getByRole`, `getByTestId`, and available `data-qa` attributes over XPath/CSS selectors.
- Use strict TypeScript types for `Page`, `Locator`, test data, environment configuration, and return values.
- Preserve each page object's fluent page-navigation behavior where useful, while keeping Playwright APIs and assertions type-safe.
- Use the existing environment and script conventions from `aim-playwright/package.json`.

## Constraints

### Must

- Follow the existing Playwright project patterns in `aim-playwright/pages`, `aim-playwright/tests`, `aim-playwright/fixtures`, `aim-playwright/constants`, and `aim-playwright/playwright.config.ts`.
- Use `@playwright/test` `test`, `expect`, `Page`, and `Locator` APIs.
- Use `await page.goto("/")` with `baseURL` configured from environment variables.
- Use Playwright locators and assertions instead of `WebDriverWait`, `ExpectedConditions`, `ThreadLocal`, or Java `Duration` waits.
- Prefer:
  - `getByRole("button", { name: "..." })` for buttons;
  - `getByRole("link", { name: "..." })` for navigation links;
  - `getByTestId("...")` or `locator("[data-qa='...']")` for elements that expose `data-qa` attributes;
  - semantic `getByLabel` or `getByPlaceholder` where the existing form supports an accessible name.
- Generate a unique account email for each registration test run and reuse it within the account lifecycle test.
- Configure serial account lifecycle tests so create, logout, login, and delete run in the required sequence.
- Keep test state isolated where no stateful lifecycle dependency is required.
- Preserve the existing account registration values:
  - password `12345678`;
  - first name `Mohammed`;
  - last name `Taher`;
  - address `Alexandria`;
  - country `Canada`;
  - state `Alex`;
  - city `Alexandria`;
  - zip code `34597`;
  - mobile number `01234567893`.
- Preserve the existing success-text assertions:
  - `ACCOUNT CREATED!`;
  - `ACCOUNT DELETED!`;
  - incorrect credentials message.
- Keep environment support for Development, Preprod, and Production through `.env.Dev`, `.env.Preprod`, and `.env.Prod`.
- Add or maintain required project configuration:
  - environment files: `.env.example`, `.env.Dev`, `.env.Preprod`, `.env.Prod`;
  - ESLint flat config: `eslint.config.mjs`;
  - Prettier config, for example `.prettierrc.json` and `.prettierignore`;
  - Husky hooks under `.husky`, including `pre-commit`;
  - Commitlint configuration: `commitlint.config.ts`;
  - Jenkins pipeline: `Jenkinsfile`;
  - package scripts for Playwright, linting, formatting, and hooks.
- Ensure generated environment files contain no real secrets or credentials.
- Use Windows-compatible paths and commands in Jenkins when the Jenkins agent is Windows.

### Must Not

- Do not add Selenium, TestNG, Allure Java, Appium, WebDriver, or Selenium wait dependencies.
- Do not use raw fixed `waitForTimeout` calls in tests.
- Do not copy Java package or ThreadLocal concepts into the Playwright implementation.
- Do not silently weaken or remove assertions.
- Do not modify unrelated SauceDemo or existing API examples merely to satisfy the conversion.
- Do not expose credentials or environment values that are not already intended to be configurable.

### Out of Scope

- Converting Appium/mobile tests or Android/iOS capabilities.
- Converting Java API tests and API helper utilities.
- Converting Allure reporting or Selenium screenshot/listener utilities.
- Converting the Selenium TestNG XML suite as-is; Playwright tags and spec organization replace it.
- Changing the external Automation Exercise application or its business requirements.

## Current State

- Source Selenium repository: `D:\Work-Development\02_Code\Automation\AIMTechAutomationPlayground`
- Target Playwright repository: `D:\Work-Development\02_Code\Automation\converted-playwright-framework`
- Target package scripts currently include `e2e`, `e2eAPI`, `e2eUI`, `e2eDev`, `e2ePreprod`, `e2eProd`, `lint`, `lint:fix`, `prettier`, `prettier:fix`, `pre-commit`, and `prepare`.
- Target dependencies include `@playwright/test`, `typescript`, `eslint`, `eslint-plugin-playwright`, `prettier`, `prettier-plugin-packagejson` if already installed, `husky`, `commitlint`, `env-cmd`, and `dotenv`.
- Target TypeScript configuration uses strict TypeScript and includes pages, tests, reporters, fixtures, constants, and configuration files.
- Target Playwright configuration already loads environment variables, sets base URL and browser projects, retries, workers, reporters, action timeout, navigation timeout, and trace behavior.
- Target page object style currently classes such as `LoginPage` store `Page` and `Locator` fields, expose async assertion/action methods, and use Playwright assertions.
- Relevant Java page objects:
  - `src/main/java/pages/Homepage.java`
  - `src/main/java/pages/LoginSignUpPage.java`
  - `src/main/java/pages/RegistrationPage.java`
  - `src/main/java/pages/AccountCreationPage.java`
  - `src/main/java/pages/AccountDeletionPage.java`
  - `src/main/java/pages/ProductsListPage.java`
  - `src/main/java/pages/ProductDetailsPage.java`
- Relevant Java UI tests:
  - `src/test/java/automationExerciseTests/UserRegistration.java`
  - `src/test/java/automationExerciseTests/Products.java`

## Tasks

### T1: Align project configuration and environment support

What:

- Verify and, if needed, complete `package.json` scripts and package dependencies for Playwright, ESLint, Prettier, Husky, Commitlint, `env-cmd`, and TypeScript.
- Add or update `eslint.config.mjs` with flat ESLint configuration for JavaScript and TypeScript Playwright files, no-`waitForTimeout` enforcement in specs, strict relevant rules, and node/browser globals.
- Add Prettier configuration and ignore files using the target project's existing formatting style.
- Add `.env.example` and environment-specific `.env.Dev`, `.env.Preprod`, and `.env.Prod` files. Define at least `BASE_URL` and `ENVIRONMENT`, and set Development, Preprod, and Production values appropriately for the Automation Exercise destination.
- Verify `.gitignore` excludes local environment overrides, Playwright reports, traces, screenshots, and dependencies while keeping safe `.env.example` tracked.
- Configure Husky so `pre-commit` runs linting and formatting checks.
- Configure Commitlint with a conventional commit ruleset.
- Update `Jenkinsfile` to install dependencies and browsers, select an environment script, run the relevant suite, and publish/archive Playwright reports on Unix and Windows agents.

Files:

- `package.json`
- `package-lock.json` or `yarn.lock`
- `.env.example`
- `.env.Dev`
- `.env.Preprod`
- `.env.Prod`
- `.gitignore`
- `eslint.config.mjs`
- `.prettierrc.json`
- `.prettierignore`
- `commitlint.config.ts`
- `.husky/pre-commit`
- `.husky/commit-msg`
- `Jenkinsfile`

Verify:

- `yarn lint`
- `yarn prettier`
- `yarn tsc --noEmit` if a script or direct invocation is available
- Pre-commit and commit-message hooks execute successfully.

### T2: Convert the home and shared navigation page

What:

- Create `pages/homePage.ts`.
- Define typed `Locator` fields for the slider carousel, login link, logout link, delete-account link, and products link.
- Prefer role locators for links and a stable `data-qa`, ID, or CSS locator only for the slider where no role is available.
- Implement fluent methods for loaded state, logged-in state, logged-out state, and navigation to login/signup, account deletion, and products.
- Use `expect(page).toHaveTitle("Automation Exercise")`, `toHaveURL`, `toBeVisible`, and `toBeHidden` instead of Selenium waits and boolean assertions.
- Return correctly typed page object instances from navigation actions.
- Preserve the existing rule that login, logout, and delete links are visible or hidden according to authenticated state.

Files:

- `pages/homePage.ts`

Verify:

- A typed compile passes.
- Home page tests demonstrate visible carousel and correct authenticated link states.

### T3: Convert login and signup behavior

What:

- Create `pages/loginSignUpPage.ts`.
- Locate signup name/email fields and signup button using `data-qa` attributes or accessible roles.
- Locate login email/password fields and login button using stable IDs, `data-qa`, labels, or roles.
- Implement loaded-state assertions including URL and signup-button visibility.
- Implement `fillSignUpForm(name: string, email: string): Promise<this>`, `fillLoginForm(email: string, password: string): Promise<this>`, and click methods that return `Promise<RegistrationPage>` or `Promise<HomePage>`.
- Implement typed optional assertions for incorrect credentials if a login-negative test is included.
- Remove explicit waits and Java `Boolean`/`Assert` usage.

Files:

- `pages/loginSignUpPage.ts`

Verify:

- Existing or converted tests can fill and submit both forms.
- Incorrect credentials, if tested, match the existing message.

### T4: Convert account registration and result pages

What:

- Create `pages/registrationPage.ts`:
  - type locators for title, password, name, address, country, state, city, zip, mobile, and create-account controls;
  - use IDs or `data-qa` attributes where available;
  - implement `checkThatRegistrationPageShouldBeLoaded()`;
  - implement `fillInRegistrationForm()` using only Playwright `fill` and `selectOption`;
  - return `Promise<AccountCreationPage>` after account creation.
- Create `pages/accountCreationPage.ts`:
  - verify URL contains `/account_created`;
  - verify exact account-created heading text;
  - implement continuation to `HomePage`.
- Create `pages/accountDeletionPage.ts`:
  - verify URL contains `/delete_account`;
  - verify exact account-deleted heading text;
  - implement continuation to `HomePage`.
- Use `expect(locator).toBeVisible()` and `toContainText`/`toHaveText` without explicit Selenium-style waits.

Files:

- `pages/registrationPage.ts`
- `pages/accountCreationPage.ts`
- `pages/accountDeletionPage.ts`

Verify:

- Registration, account creation, and account deletion assertions pass in Chromium.
- Country selection is `Canada` and the submitted values preserve the source behavior.

### T5: Convert product listing and product details behavior

What:

- Create `pages/productsListPage.ts`.
- Locate the all-products heading and features list using semantic or CSS locators as appropriate.
- Implement product-list loaded assertions, first-product name/price getters, and first-product navigation.
- Create `pages/productDetailsPage.ts`.
- Assert URL contains `/product_details/1` and verify exact product name and price returned from the listing page.
- Replace all explicit waits and Selenium text retrieval with Playwright locators and async getters.

Files:

- `pages/productsListPage.ts`
- `pages/productDetailsPage.ts`

Verify:

- The product name and price read on the listing page match the corresponding values on the details page.
- The details URL and product information are visible.

### T6: Convert the stateful account lifecycle test

What:

- Create or replace `tests/userRegistration.spec.ts`.
- Use a typed account fixture or local interface for generated email and fixed password.
- Generate one email once for the lifecycle, for example `test-${Date.now()}-${randomUUID()}@gmail.com`.
- Use `test.describe.serial` so account creation, logout, login, and deletion execute in business order.
- Use `test.beforeEach` only for common setup or navigation when it does not break lifecycle state.
- Implement four Playwright tests or one scoped lifecycle test that reproduces the Java test sequence.
- Ensure cleanup/deletion cannot leave a stale account when a test failure occurs before the delete step, while avoiding cleanup that hides legitimate assertions.
- Tag the suite consistently, for example `@AutomationExercise`, `@UserLifecycle`, `@Regression`.

Files:

- `tests/userRegistration.spec.ts`
- `fixtures/userRegistration.ts` if fixture extraction improves reuse

Verify:

- `yarn e2eDev --grep "@UserLifecycle"` or an equivalent environment script passes in Chromium.
- Each lifecycle step runs only after its dependency.
- The generated account email is used for signup and login.

### T7: Convert the product-flow test

What:

- Create `tests/products.spec.ts`.
- Navigate to the home page and follow the products link.
- Capture the first product name and price with async page-object getters.
- Open the first product details page.
- Assert that product details URL, name, and price match the listing values.
- Tag the test consistently, for example `@AutomationExercise`, `@Products`, `@Regression`.

Files:

- `tests/products.spec.ts`

Verify:

- `yarn e2eDev --grep "@Products"` passes in Chromium.
- Listing and details values match.

### T8: Remove or exclude irrelevant Selenium remnants

What:

- Do not copy Java Selenium implementation, driver factories, TestNG listeners, Allure helpers, mobile capabilities, or API classes into the Playwright project.
- If temporary Java source references remain in migration notes, ensure they are only documentation and are not imported or compiled.
- Verify the target TypeScript source contains no Selenium imports, `By`, `WebDriverWait`, `ExpectedConditions`, or Java-style `ThreadLocal`.

Files:

- Target `aim-playwright/**/*.ts`
- Target `aim-playwright/package.json`

Verify:

- `rg "WebDriverWait|ExpectedConditions|ThreadLocal|org\.openqa|org\.testng|By\." pages tests` in the target project returns no matches.
- `yarn lint`
- `yarn prettier`

## Validation

- Run `yarn e2eDev --project=chromium --grep "@UserLifecycle"` and confirm the account lifecycle passes.
- Run `yarn e2eDev --project=chromium --grep "@Products"` and confirm the product comparison passes.
- Run `yarn lint` and `yarn prettier`; both must pass.
- Run strict TypeScript validation, for example `yarn tsc --noEmit` or the project-defined equivalent.
- Run at least one full Chromium suite with `yarn e2eDev --project=chromium`.
- Review Playwright HTML, JSON, JUnit, and custom HTML reports for assertion failures, traces, screenshots, and retries.
- Verify Preprod and Production environment scripts select the intended environment file and base URL without committing real secrets.
- Verify Jenkins can install Yarn dependencies, install Playwright browsers, execute the suite, and archive/publish reports.
