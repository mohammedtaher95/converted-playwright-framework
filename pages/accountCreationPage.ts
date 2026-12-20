import { expect, type Locator, type Page } from "@playwright/test";

export class AccountCreationPage {
  readonly page: Page;
  readonly successMessage: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.successMessage = this.page.locator('[data-qa="account-created"]');
    this.continueButton = this.page.locator('[data-qa="continue-button"]');
  }

  async checkThatUserShouldBeNavigatedToCreationSuccessPage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/account_created\/?$/);
    await expect(this.successMessage).toBeVisible();
    await expect(this.successMessage).toHaveText("ACCOUNT CREATED!");
  }

  async clickOnContinueButton(): Promise<void> {
    await this.continueButton.click();
  }
}
