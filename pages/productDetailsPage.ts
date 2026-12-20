import { expect, type Locator, type Page } from "@playwright/test";

export class ProductDetailsPage {
  readonly page: Page;
  readonly productInfo: Locator;
  readonly productName: Locator;
  readonly productPrice: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productInfo = this.page.locator(".product-information");
    this.productName = this.productInfo.locator("h2");
    this.productPrice = this.page.locator(".product-information > span > span");
  }

  async checkThatUserShouldBeNavigatedToProductDetailsPage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/product_details\/1\/?$/);
    await expect(this.productInfo).toBeVisible();
  }

  async checkThatProductNameShouldBeDisplayed(
    expectedProductName: string,
  ): Promise<void> {
    await expect(this.productName).toBeVisible();
    await expect(this.productName).toHaveText(expectedProductName);
  }

  async checkThatProductPriceShouldBeDisplayed(
    expectedProductPrice: string,
  ): Promise<void> {
    await expect(this.productPrice).toBeVisible();
    await expect(this.productPrice).toHaveText(expectedProductPrice);
  }
}
