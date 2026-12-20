import { test } from "@playwright/test";
import { HomePage } from "../pages/homePage";
import { ProductDetailsPage } from "../pages/productDetailsPage";
import { ProductsListPage } from "../pages/productsListPage";

test.describe("Automation Exercise products @AutomationExercise @Products @Regression", () => {
  test("first product details match the products list", async ({ page }) => {
    await page.goto("/");

    const homePage = new HomePage(page);
    await homePage.checkThatHomePageShouldBeLoaded();
    await homePage.clickOnProductsLink();

    const productsListPage = new ProductsListPage(page);
    await productsListPage.checkThatUserShouldBeNavigatedToProductsListPage();
    const firstProductName = await productsListPage.getFirstProductName();
    const firstProductPrice = await productsListPage.getFirstProductPrice();
    await productsListPage.clickOnViewFirstProductButton();

    const productDetailsPage = new ProductDetailsPage(page);
    await productDetailsPage.checkThatUserShouldBeNavigatedToProductDetailsPage();
    await productDetailsPage.checkThatProductNameShouldBeDisplayed(
      firstProductName,
    );
    await productDetailsPage.checkThatProductPriceShouldBeDisplayed(
      firstProductPrice,
    );
  });
});
