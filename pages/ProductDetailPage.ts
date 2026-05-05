import { Page, Locator } from "@playwright/test";

export class ProductDetailPage {
  readonly page: Page;
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartButton = page.locator("[data-test-id=\"addToCart\"]");
  }

  async addToCart() {
    await this.addToCartButton.waitFor({ state: "visible", timeout: 10000 });
    await this.addToCartButton.click();
  }
}
