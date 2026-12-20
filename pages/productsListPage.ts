import { expect, type Locator, type Page } from "@playwright/test";

export class ProductsListPage {
  readonly page: Page;
  readonly allProductsHeaderText: Locator;
  readonly productsList: Locator;
  readonly firstProductName: Locator;
  readonly firstProductPrice: Locator;
  readonly viewFirstProductLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.allProductsHeaderText = this.page.getByRole("heading", {
      level: 2,
      name: "All Products",
    });
    this.productsList = this.page.locator(".features_items");
    const firstProductInfo = this.productsList.locator(".productinfo").first();
    this.firstProductName = firstProductInfo.locator("p");
    this.firstProductPrice = firstProductInfo.locator("h2");
    this.viewFirstProductLink = this.page.locator(
      'a[href="/product_details/1"]',
    );
  }

  async checkThatUserShouldBeNavigatedToProductsListPage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/products\/?$/);
    await expect(this.allProductsHeaderText).toBeVisible();
    await expect(this.productsList).toBeVisible();
  }

  async clickOnViewFirstProductButton(): Promise<void> {
    await this.viewFirstProductLink.click();
    await expect(this.page).toHaveURL(/\/product_details\/1\/?$/);
  }

  async getFirstProductName(): Promise<string> {
    await expect(this.firstProductName).toBeVisible();
    return (await this.firstProductName.innerText()).trim();
  }

  async getFirstProductPrice(): Promise<string> {
    await expect(this.firstProductPrice).toBeVisible();
    return (await this.firstProductPrice.innerText()).trim();
  }
}
