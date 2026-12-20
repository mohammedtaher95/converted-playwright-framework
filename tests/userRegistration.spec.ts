import { randomUUID } from "node:crypto";
import { test, type Page } from "@playwright/test";
import { AccountCreationPage } from "../pages/accountCreationPage";
import { AccountDeletionPage } from "../pages/accountDeletionPage";
import { HomePage } from "../pages/homePage";
import { LoginSignUpPage } from "../pages/loginSignUpPage";
import { RegistrationPage } from "../pages/registrationPage";

interface AccountCredentials {
  name: string;
  email: string;
  password: string;
}

async function removeAccountIfPresent(
  page: Page,
  account: AccountCredentials,
): Promise<void> {
  await page.goto("/");

  const homePage = new HomePage(page);
  await homePage.checkThatHomePageShouldBeLoaded();

  if (!(await homePage.logoutLink.isVisible())) {
    await homePage.clickOnLoginLink();
    const loginSignUpPage = new LoginSignUpPage(page);
    await loginSignUpPage.fillLoginForm(account.email, account.password);
    await loginSignUpPage.clickOnLoginButton();
    await homePage.checkThatUserShouldBeLoggedIn();
  }

  await homePage.clickOnDeleteAccountLink();
  const accountDeletionPage = new AccountDeletionPage(page);
  await accountDeletionPage.checkThatUserShouldBeNavigatedToAccountDeletionPage();
  await accountDeletionPage.clickOnContinueButton();
  await homePage.checkThatUserShouldBeLoggedOut();
}

test.describe
  .serial("Automation Exercise user lifecycle @AutomationExercise @UserLifecycle @Regression", () => {
  test("user can create, log out, log in, and delete an account", async ({
    page,
  }, testInfo) => {
    const account: AccountCredentials = {
      name: "Mohammed",
      email: `test-${Date.now()}-${randomUUID()}@gmail.com`,
      password: "12345678",
    };
    let accountCreated = false;

    try {
      await page.goto("/");

      const homePage = new HomePage(page);
      await homePage.checkThatHomePageShouldBeLoaded();
      await homePage.clickOnLoginLink();

      const loginSignUpPage = new LoginSignUpPage(page);
      await loginSignUpPage.checkThatLoginSignUpPageShouldBeLoaded();
      await loginSignUpPage.fillSignUpForm(account.name, account.email);
      await loginSignUpPage.clickOnSignUpButton();

      const registrationPage = new RegistrationPage(page);
      await registrationPage.checkThatRegistrationPageShouldBeLoaded();
      await registrationPage.fillInRegistrationForm();
      await registrationPage.clickOnCreateAccountButton();
      accountCreated = true;

      const accountCreationPage = new AccountCreationPage(page);
      await accountCreationPage.checkThatUserShouldBeNavigatedToCreationSuccessPage();
      await accountCreationPage.clickOnContinueButton();
      await homePage.checkThatHomePageShouldBeLoaded();
      await homePage.checkThatUserShouldBeLoggedIn();

      await homePage.clickOnLogoutLink();
      await loginSignUpPage.checkThatLoginSignUpPageShouldBeLoaded();
      await loginSignUpPage.fillLoginForm(account.email, account.password);
      await loginSignUpPage.clickOnLoginButton();
      await homePage.checkThatHomePageShouldBeLoaded();
      await homePage.checkThatUserShouldBeLoggedIn();

      await homePage.clickOnDeleteAccountLink();
      accountCreated = false;

      const accountDeletionPage = new AccountDeletionPage(page);
      await accountDeletionPage.checkThatUserShouldBeNavigatedToAccountDeletionPage();
      await accountDeletionPage.clickOnContinueButton();
      await homePage.checkThatHomePageShouldBeLoaded();
      await homePage.checkThatUserShouldBeLoggedOut();
    } catch (error) {
      if (accountCreated) {
        try {
          await removeAccountIfPresent(page, account);
        } catch (cleanupError) {
          await testInfo.attach("account-cleanup-error", {
            body: String(cleanupError),
            contentType: "text/plain",
          });
        }
      }

      throw error;
    }
  });
});
