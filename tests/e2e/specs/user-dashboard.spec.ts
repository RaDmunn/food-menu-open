import { expect, test } from "@playwright/test";
import {
  createDashboardCategories,
  createOwnerMenus,
  createOwnerRestaurants,
  createOwnerUser,
  ownerToken,
} from "../fixtures/mockData";
import { UserDashboardPage } from "../pages/user-dashboard.page";
import { fulfillJson } from "../utils/http";
import { seedSession } from "../utils/session";

test("TC-06 Неавторизований користувач перенаправляється з /user на /auth", async ({
  page,
}) => {
  await page.goto("/user");
  await page.waitForURL(/\/auth$/, { timeout: 30_000 });
  await expect(page.locator(".auth-page__card")).toBeVisible();
});

test("TC-07 Кабінет власника завантажує ресторани та меню", async ({ page }) => {
  const dashboardPage = new UserDashboardPage(page);

  await seedSession(page, createOwnerUser(), ownerToken);
  await page.route(/\/api\/restaurants\?my=true$/, async (route) => {
    await fulfillJson(route, { restaurants: createOwnerRestaurants() });
  });
  await page.route(/\/api\/menu\?my=true$/, async (route) => {
    await fulfillJson(route, { menus: createOwnerMenus() });
  });
  await page.route(/\/api\/menu\/categories\?restaurant=rest-1$/, async (route) => {
    await fulfillJson(route, { categories: createDashboardCategories() });
  });

  await dashboardPage.goto();
  await dashboardPage.waitForLoaded();

  await expect(page.getByText("Bistro Verde")).toBeVisible();
  await dashboardPage.openTab("Menu Management");
  await expect(page.getByText("All Day Menu")).toBeVisible();
});

test("TC-08 Власник може створити перший ресторан", async ({ page }) => {
  const dashboardPage = new UserDashboardPage(page);
  let requestBody: Record<string, unknown> | undefined;

  await seedSession(page, createOwnerUser(), ownerToken);
  await page.route(/\/api\/restaurants\?my=true$/, async (route) => {
    await fulfillJson(route, { restaurants: [] });
  });
  await page.route(/\/api\/menu\?my=true$/, async (route) => {
    await fulfillJson(route, { menus: [] });
  });
  await page.route(/\/api\/restaurants$/, async (route) => {
    requestBody = route.request().postDataJSON() as Record<string, unknown>;

    await fulfillJson(
      route,
      {
        restaurant: {
          _id: "rest-new",
          name: requestBody.name,
          description: requestBody.description,
          status: "pending",
          cuisineType: requestBody.cuisineType,
          address: {
            street: (requestBody.address as Record<string, string>).street,
            city: (requestBody.address as Record<string, string>).city,
            country: (requestBody.address as Record<string, string>).country,
          },
        },
      },
      201
    );
  });

  await dashboardPage.goto();
  await dashboardPage.waitForLoaded();
  await dashboardPage.fillRestaurantForm({
    name: "Test Osteria",
    description: "Demo restaurant for laboratory work.",
    cuisine: "Italian",
    street: "10 Victory Avenue",
    city: "Lviv",
  });
  await dashboardPage.submitRestaurant();

  await expect(page.getByText("Test Osteria")).toBeVisible();
  expect(requestBody?.name).toBe("Test Osteria");
  expect(requestBody?.cuisineType).toEqual(["Italian"]);
});

test("TC-09 Власник може створити нове меню для наявного ресторану", async ({
  page,
}) => {
  const dashboardPage = new UserDashboardPage(page);
  let requestBody: Record<string, unknown> | undefined;

  await seedSession(page, createOwnerUser(), ownerToken);
  await page.route(/\/api\/restaurants\?my=true$/, async (route) => {
    await fulfillJson(route, { restaurants: createOwnerRestaurants().slice(0, 1) });
  });
  await page.route(/\/api\/menu\?my=true$/, async (route) => {
    await fulfillJson(route, { menus: [] });
  });
  await page.route(/\/api\/menu\/categories\?restaurant=rest-1$/, async (route) => {
    await fulfillJson(route, { categories: createDashboardCategories() });
  });
  await page.route(/\/api\/menu\/create$/, async (route) => {
    requestBody = route.request().postDataJSON() as Record<string, unknown>;

    await fulfillJson(
      route,
      {
        menu: {
          _id: "menu-new",
          name: requestBody.name,
          description: requestBody.description,
          currency: requestBody.currency,
          isActive: requestBody.isActive,
          restaurant: {
            _id: "rest-1",
            name: "Bistro Verde",
          },
          categories: [],
          createdAt: "2026-04-08T10:00:00.000Z",
        },
      },
      201
    );
  });

  await dashboardPage.goto();
  await dashboardPage.waitForLoaded();
  await dashboardPage.openTab("Menu Management");
  await dashboardPage.openCreateMenuForm();
  await dashboardPage.fillMenuForm({
    name: "Lunch Specials",
    description: "Business lunch from 12:00 to 16:00.",
  });
  await dashboardPage.submitMenu();

  await expect(page.getByText("Lunch Specials")).toBeVisible();
  expect(requestBody?.restaurantId).toBe("rest-1");
});
