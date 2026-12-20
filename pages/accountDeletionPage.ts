import { expect, type Locator, type Page } from "@playwright/test";

export class AccountDeletionPage {
  readonly page: Page;
  readonly successMessage: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.successMessage = this.page.locator('[data-qa="account-deleted"]');
    this.continueButton = this.page.locator('[data-qa="continue-button"]');
  }

  async checkThatUserShouldBeNavigatedToAccountDeletionPage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/delete_account\/?$/);
    await expect(this.successMessage).toBeVisible();
    await expect(this.successMessage).toHaveText("ACCOUNT DELETED!");
  }

  async clickOnContinueButton(): Promise<void> {
    await this.continueButton.click();
  }
}
