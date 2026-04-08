import { expect, type Page } from "@playwright/test";

export class UserDashboardPage {
  constructor(private readonly page: Page) {}

  get heading() {
    return this.page.getByRole("heading", {
      name: "Restaurant Dashboard",
    });
  }

  async goto() {
    await this.page.goto("/user");
  }

  async waitForLoaded() {
    await expect(this.heading).toBeVisible();
  }

  async openTab(name: "My Restaurants" | "Menu Management" | "Settings") {
    await this.page.getByRole("button", { name }).click();
  }

  async fillRestaurantForm(data: {
    name: string;
    description?: string;
    cuisine: string;
    street: string;
    city: string;
  }) {
    await this.page
      .locator('input[placeholder="Enter restaurant name"]')
      .fill(data.name);

    if (data.description) {
      await this.page
        .locator('textarea[placeholder="Describe your restaurant"]')
        .fill(data.description);
    }

    await this.page
      .locator(".restaurant-form__checkbox-item", { hasText: data.cuisine })
      .click();
    await this.page
      .locator('input[placeholder="Enter street address"]')
      .fill(data.street);
    await this.page.locator('input[placeholder="Enter city"]').fill(data.city);
  }

  async submitRestaurant() {
    await this.page
      .getByRole("button", {
        name: /Create Restaurant|Update Restaurant/i,
      })
      .click();
  }

  async openCreateMenuForm() {
    await this.page
      .getByRole("button", { name: /Create (First|New) Menu/i })
      .first()
      .click();
  }

  async fillMenuForm(data: {
    name: string;
    description?: string;
    restaurantName?: string;
  }) {
    if (data.restaurantName) {
      await this.page.locator(".create-menu-form__custom-select-trigger").click();
      await this.page
        .locator(".create-menu-form__custom-select-option", {
          hasText: data.restaurantName,
        })
        .click();
    }

    await this.page
      .locator('input[placeholder="e.g., Main Menu, Lunch Menu, Dinner Menu"]')
      .fill(data.name);

    if (data.description) {
      await this.page
        .locator('textarea[placeholder="Brief description of this menu (optional)"]')
        .fill(data.description);
    }
  }

  async submitMenu() {
    await this.page.getByRole("button", { name: /Create Menu|Update Menu/i }).click();
  }
}
