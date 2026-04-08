import { expect, type Page } from "@playwright/test";

export class AdminDashboardPage {
  constructor(private readonly page: Page) {}

  async goto() {
    await this.page.goto("/admin");
    await expect(this.page.getByRole("heading", { name: "Admin Dashboard" })).toBeVisible();
  }

  async openTab(name: "Overview" | "Restaurant Management" | "Users") {
    await this.page.getByRole("button", { name }).click();
  }
}
