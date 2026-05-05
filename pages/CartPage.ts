import { Page, Locator } from "@playwright/test";

export class CartPage {
  readonly page: Page;
  readonly productName: Locator;
  readonly productPrice: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productName = page.locator("#onboarding_item_list [class*='name']").first();
    this.productPrice = page.locator("#onboarding_item_list").getByText("TL").first();
  }

  async skipLogin() {
    try {
      const skipBtn = this.page.locator(".checkoutui-Modal-iHhyy79iR28NvF33vKJb");
      await skipBtn.waitFor({ state: "visible", timeout: 5000 });
      await skipBtn.click();
    } catch {}
  }

  async goToCart() {
    await this.page.getByRole("link", { name: "Sepetim" }).click();
  }
}
