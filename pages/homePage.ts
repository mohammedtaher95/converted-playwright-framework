import { expect, type Locator, type Page } from "@playwright/test";

export class HomePage {
  readonly page: Page;
  readonly sliderCarousel: Locator;
  readonly loginLink: Locator;
  readonly logoutLink: Locator;
  readonly deleteAccountLink: Locator;
  readonly productsLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.sliderCarousel = this.page.locator("#slider-carousel").first();
    this.loginLink = this.page.getByRole("link", {
      name: /signup\s*\/\s*login/i,
    });
    this.logoutLink = this.page.getByRole("link", {
      name: "Logout",
      exact: true,
    });
    this.deleteAccountLink = this.page.getByRole("link", {
      name: "Delete Account",
      exact: true,
    });
    this.productsLink = this.page.getByRole("link", {
      name: /products/i,
    });
  }

  async checkThatHomePageShouldBeLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle("Automation Exercise");
    await expect(this.sliderCarousel).toBeVisible();
  }

  async checkThatUserShouldBeLoggedIn(): Promise<void> {
    await expect(this.logoutLink).toBeVisible();
    await expect(this.deleteAccountLink).toBeVisible();
    await expect(this.loginLink).toBeHidden();
  }

  async checkThatUserShouldBeLoggedOut(): Promise<void> {
    await expect(this.loginLink).toBeVisible();
    await expect(this.deleteAccountLink).toBeHidden();
    await expect(this.logoutLink).toBeHidden();
  }

  async clickOnLoginLink(): Promise<void> {
    await this.loginLink.click();
    await expect(this.page).toHaveURL(/\/login\/?$/);
  }

  async clickOnLogoutLink(): Promise<void> {
    await this.logoutLink.click();
    await expect(this.page).toHaveURL(/\/login\/?$/);
  }

  async clickOnDeleteAccountLink(): Promise<void> {
    await this.deleteAccountLink.click();
    await expect(this.page).toHaveURL(/\/delete_account\/?$/);
  }

  async clickOnProductsLink(): Promise<void> {
    await this.productsLink.click();
    await expect(this.page).toHaveURL(/\/products\/?$/);
  }
}
