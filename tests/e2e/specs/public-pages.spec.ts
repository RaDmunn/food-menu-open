import { expect, test } from "@playwright/test";
import {
  createPublicMenu,
  createPublicRestaurant,
  createPublicRestaurantMenus,
} from "../fixtures/mockData";
import { fulfillJson } from "../utils/http";

test("TC-11 Публічна сторінка ресторану показує деталі та лише активні меню", async ({
  page,
}) => {
  await page.route(/\/api\/restaurants\/slug\/bistro-verde$/, async (route) => {
    await fulfillJson(route, { restaurant: createPublicRestaurant() });
  });

  await page.route(/\/api\/menu\?restaurant=rest-1$/, async (route) => {
    await fulfillJson(route, { menus: createPublicRestaurantMenus() });
  });

  await page.goto("/bistro-verde");

  await expect(page.getByRole("heading", { name: "Bistro Verde" })).toBeVisible();
  await expect(page.getByText("+40 700 123 456")).toBeVisible();
  await expect(page.locator(".menu-card__title", { hasText: "All Day Menu" })).toBeVisible();
  await expect(page.locator(".menu-card__title", { hasText: "Seasonal Tasting" })).toHaveCount(0);
});

test("TC-12 Публічна сторінка меню приховує неактивний контент і повертає до ресторану", async ({
  page,
}) => {
  await page.route(/\/api\/restaurants\/slug\/bistro-verde$/, async (route) => {
    await fulfillJson(route, { restaurant: createPublicRestaurant() });
  });

  await page.route(/\/api\/menu\/slug\/rest-1\/all-day-menu$/, async (route) => {
    await fulfillJson(route, { menu: createPublicMenu() });
  });

  await page.goto("/bistro-verde/all-day-menu");

  await expect(page.getByRole("heading", { name: "All Day Menu" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Desserts" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Secret Menu" })).toHaveCount(0);
  await expect(page.getByText("Bruschetta Verde")).toBeVisible();
  await expect(page.getByText("Archived Bite")).toHaveCount(0);

  await page.getByRole("button", { name: "Desserts" }).click();
  await expect(page.getByText("Burnt Cheesecake")).toBeVisible();

  await page.getByRole("button", { name: /Back to Bistro Verde/i }).click();
  await expect(page).toHaveURL(/\/bistro-verde$/);
});
