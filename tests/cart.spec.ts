import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { ProductDetailPage } from "../pages/ProductDetailPage";
import { CartPage } from "../pages/CartPage";

test("Login olmadan urun sepete eklenebilmeli", async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.navigate();
  await homePage.acceptCookiesIfVisible();

  const productPage = await homePage.clickFirstProduct();

  const productDetailPage = new ProductDetailPage(productPage);
  const cartPage = new CartPage(productPage);

  await productDetailPage.addToCart();
  await cartPage.skipLogin();
  await cartPage.goToCart();

  await expect(cartPage.productName).toBeVisible();
  await expect(cartPage.productPrice).toBeVisible();
});
