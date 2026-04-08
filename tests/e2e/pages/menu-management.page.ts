import { expect, type Page } from "@playwright/test";

export class MenuManagementPage {
  constructor(private readonly page: Page) {}

  async goto(menuId: string) {
    await this.page.goto(`/menu/${menuId}`);
    await expect(this.page.getByRole("heading", { name: "All Day Menu" })).toBeVisible();
  }

  async openCreateSectionForm() {
    await this.page
      .getByRole("button", { name: /Add (First )?Section/i })
      .first()
      .click();
  }

  async fillSectionForm(data: {
    name: string;
    description?: string;
    sortOrder?: number;
  }) {
    await this.page
      .locator('input[placeholder="e.g., Kitchen, Bar, Desserts, Lunch"]')
      .fill(data.name);

    if (data.description) {
      await this.page
        .locator('textarea[placeholder="Optional description for this section"]')
        .fill(data.description);
    }

    if (typeof data.sortOrder === "number") {
      await this.page.locator('input[placeholder="0"]').fill(String(data.sortOrder));
    }
  }

  async submitSection() {
    await this.page.getByRole("button", { name: /Create Section|Update Section/i }).click();
  }
}
