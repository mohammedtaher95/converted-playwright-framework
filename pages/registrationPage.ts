import { expect, type Locator, type Page } from "@playwright/test";

export class RegistrationPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly passwordField: Locator;
  readonly firstNameField: Locator;
  readonly lastNameField: Locator;
  readonly addressField: Locator;
  readonly countryField: Locator;
  readonly stateField: Locator;
  readonly cityField: Locator;
  readonly zipCode: Locator;
  readonly mobileNumber: Locator;
  readonly createAccountButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = this.page.locator("h2.title.text-center");
    this.passwordField = this.page.locator("#password");
    this.firstNameField = this.page.locator("#first_name");
    this.lastNameField = this.page.locator("#last_name");
    this.addressField = this.page.locator("#address1");
    this.countryField = this.page.locator("#country");
    this.stateField = this.page.locator("#state");
    this.cityField = this.page.locator("#city");
    this.zipCode = this.page.locator("#zipcode");
    this.mobileNumber = this.page.locator("#mobile_number");
    this.createAccountButton = this.page.locator('[data-qa="create-account"]');
  }

  async checkThatRegistrationPageShouldBeLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/signup\/?$/);
    await expect(this.pageTitle).toBeVisible();
    await expect(this.passwordField).toBeVisible();
  }

  async fillInRegistrationForm(): Promise<void> {
    await this.passwordField.fill("12345678");
    await this.firstNameField.fill("Mohammed");
    await this.lastNameField.fill("Taher");
    await this.addressField.fill("Alexandria");
    await this.countryField.selectOption({ value: "Canada" });
    await this.stateField.fill("Alex");
    await this.cityField.fill("Alexandria");
    await this.zipCode.fill("34597");
    await this.mobileNumber.fill("01234567893");
  }

  async clickOnCreateAccountButton(): Promise<void> {
    await this.createAccountButton.click();
  }
}
