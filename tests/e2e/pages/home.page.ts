import { expect, type Page } from "@playwright/test";

export class HomePage {
  constructor(private readonly page: Page) {}

  get heroTitle() {
    return this.page.locator("#hero-title");
  }

  get requestDemoLink() {
    return this.page.getByRole("link", { name: "Request demo" });
  }

  get languageTrigger() {
    return this.page.locator(".lang__trigger");
  }

  get mobileMenuButton() {
    return this.page.getByRole("button", { name: "Menu" });
  }

  get mobileMenuPanel() {
    return this.page.locator(".header-mobile.is-open");
  }

  async goto() {
    await this.page.goto("/");
    await expect(this.heroTitle).toBeVisible();
  }

  async selectLanguage(label: string) {
    await this.languageTrigger.click();
    await this.page.locator(".lang__item", { hasText: label }).click();
  }

  async openMobileMenu() {
    await this.mobileMenuButton.click();
    await expect(this.mobileMenuPanel).toBeVisible();
  }
}
