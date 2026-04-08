import { expect, type Page } from "@playwright/test";

export class AuthPage {
  constructor(private readonly page: Page) {}

  get errorBanner() {
    return this.page.locator(".auth-page__error");
  }

  async goto() {
    await this.page.goto("/auth");
    await expect(this.page.locator(".auth-page__card")).toBeVisible();
  }

  async openSignUp() {
    await this.page.getByRole("button", { name: "Sign Up" }).click();
  }

  async login(email: string, password: string) {
    await this.page.locator("#email").fill(email);
    await this.page.locator("#password").fill(password);
    await this.page.locator('form.auth-page__form button[type="submit"]').click();
  }

  async register(data: {
    name: string;
    email: string;
    phone?: string;
    role?: "Restaurant Owner" | "Admin";
    password: string;
    confirmPassword: string;
  }) {
    await this.page.locator("#name").fill(data.name);
    await this.page.locator("#reg-email").fill(data.email);
    if (data.phone) {
      await this.page.locator("#phone").fill(data.phone);
    }

    if (data.role) {
      await this.page.locator(".auth-page__custom-select-trigger").click();
      await this.page
        .locator(".auth-page__custom-select-option", { hasText: data.role })
        .click();
    }

    await this.page.locator("#reg-password").fill(data.password);
    await this.page.locator("#confirm-password").fill(data.confirmPassword);
    await this.page.locator('form.auth-page__form button[type="submit"]').click();
  }
}
