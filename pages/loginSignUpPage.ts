import { expect, type Locator, type Page } from "@playwright/test";

export class LoginSignUpPage {
  readonly page: Page;
  readonly signUpName: Locator;
  readonly signUpEmailAddress: Locator;
  readonly signUpButton: Locator;
  readonly loginEmailField: Locator;
  readonly passwordField: Locator;
  readonly loginButton: Locator;
  readonly incorrectCredentialsError: Locator;

  constructor(page: Page) {
    this.page = page;
    this.signUpName = this.page.locator('[data-qa="signup-name"]');
    this.signUpEmailAddress = this.page.locator('[data-qa="signup-email"]');
    this.signUpButton = this.page.locator('[data-qa="signup-button"]');
    this.loginEmailField = this.page.locator('[data-qa="login-email"]');
    this.passwordField = this.page.locator('input[name="password"]');
    this.loginButton = this.page.locator('[data-qa="login-button"]');
    this.incorrectCredentialsError = this.page.getByText(
      "Your email or password is incorrect!",
      { exact: true },
    );
  }

  async checkThatLoginSignUpPageShouldBeLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/login\/?$/);
    await expect(this.signUpButton).toBeVisible();
  }

  async fillSignUpForm(name: string, email: string): Promise<void> {
    await this.signUpName.fill(name);
    await this.signUpEmailAddress.fill(email);
  }

  async clickOnSignUpButton(): Promise<void> {
    await this.signUpButton.click();
    await expect(this.page).toHaveURL(/\/signup\/?$/);
  }

  async fillLoginForm(email: string, password: string): Promise<void> {
    await this.loginEmailField.fill(email);
    await this.passwordField.fill(password);
  }

  async clickOnLoginButton(): Promise<void> {
    await this.loginButton.click();
  }

  async checkThatIncorrectCredentialsErrorShouldBeDisplayed(): Promise<void> {
    await expect(this.incorrectCredentialsError).toBeVisible();
    await expect(this.incorrectCredentialsError).toHaveText(
      "Your email or password is incorrect!",
    );
  }
}
