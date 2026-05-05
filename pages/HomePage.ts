import { Page, Locator } from "@playwright/test";

export class HomePage {
  readonly page: Page;
  readonly cookieAcceptButton: Locator;
  readonly firstProduct: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cookieAcceptButton = page.getByText("Kabul Et", { exact: true });
    this.firstProduct = page.getByRole("link", { name: /listene ekle/i }).first();
  }

  async navigate() {
    await this.page.goto("https://www.hepsiburada.com");
  }

  async acceptCookiesIfVisible() {
    try {
      await this.cookieAcceptButton.waitFor({ state: "visible", timeout: 5000 });
      await this.cookieAcceptButton.click();
    } catch {}
  }

  async clickFirstProduct() {
    const popupPromise = this.page.waitForEvent("popup");
    await this.firstProduct.click();
    const productPage = await popupPromise;
    await productPage.waitForLoadState();
    return productPage;
  }
}
