import { expect, test } from "@playwright/test";
import {
  adminToken,
  createAdminRestaurants,
  createAdminUser,
  createAdminUsers,
  createOverviewStats,
} from "../fixtures/mockData";
import { AdminDashboardPage } from "../pages/admin-dashboard.page";
import { fulfillJson } from "../utils/http";
import { seedSession } from "../utils/session";

test("TC-13 Адміністратор бачить зведену статистику платформи", async ({
  page,
}) => {
  const adminPage = new AdminDashboardPage(page);

  await seedSession(page, createAdminUser(), adminToken);
  await page.route(/\/api\/admin\/overview$/, async (route) => {
    await fulfillJson(route, createOverviewStats());
  });

  await adminPage.goto();

  await expect(page.getByText("Total Users")).toBeVisible();
  await expect(page.getByText("26")).toBeVisible();
  await expect(page.getByText("14")).toBeVisible();
  await expect(page.getByText("33")).toBeVisible();
});

test("TC-14 Адміністратор може відфільтрувати користувачів і змінити їхній статус", async ({
  page,
}) => {
  const adminPage = new AdminDashboardPage(page);
  let usersState = createAdminUsers();
  let requestBody: Record<string, unknown> | undefined;

  await seedSession(page, createAdminUser(), adminToken);
  await page.route(/\/api\/admin\/overview$/, async (route) => {
    await fulfillJson(route, createOverviewStats());
  });
  await page.route(/\/api\/admin\/users$/, async (route) => {
    await fulfillJson(route, { users: usersState });
  });
  await page.route(/\/api\/admin\/users\/user-1\/status$/, async (route) => {
    requestBody = route.request().postDataJSON() as Record<string, unknown>;
    usersState = usersState.map((user) =>
      user._id === "user-1" ? { ...user, status: "SUSPENDED" } : user
    );
    await fulfillJson(route, {
      message: "User status updated successfully",
      user: usersState.find((user) => user._id === "user-1"),
    });
  });

  await adminPage.goto();
  await adminPage.openTab("Users");

  await expect(page.getByRole("heading", { name: "User Management" })).toBeVisible();
  await page
    .locator('input[placeholder="Search users by name, email, or phone..."]')
    .fill("Maria");
  await expect(page.locator("tr", { hasText: "Maria Owner" })).toBeVisible();
  await expect(page.locator("tr", { hasText: "Alex Admin" })).toHaveCount(0);

  await page.locator('tr:has-text("Maria Owner") button[title="Suspend User"]').click();
  await expect(page.locator("tr", { hasText: "Maria Owner" })).toContainText("Suspended");
  expect(requestBody?.status).toBe("SUSPENDED");
});

test("TC-15 Адміністратор може відфільтрувати ресторани та підтвердити заявку", async ({
  page,
}) => {
  const adminPage = new AdminDashboardPage(page);
  let restaurantsState = createAdminRestaurants();
  let requestBody: Record<string, unknown> | undefined;

  await seedSession(page, createAdminUser(), adminToken);
  await page.route(/\/api\/admin\/overview$/, async (route) => {
    await fulfillJson(route, createOverviewStats());
  });
  await page.route(/\/api\/admin\/restaurants$/, async (route) => {
    await fulfillJson(route, { restaurants: restaurantsState });
  });
  await page.route(/\/api\/admin\/restaurants\/rest-3\/status$/, async (route) => {
    requestBody = route.request().postDataJSON() as Record<string, unknown>;
    restaurantsState = restaurantsState.map((restaurant) =>
      restaurant._id === "rest-3"
        ? { ...restaurant, status: "active" as const }
        : restaurant
    );
    await fulfillJson(route, {
      message: "Restaurant status updated successfully",
      restaurant: restaurantsState.find((restaurant) => restaurant._id === "rest-3"),
    });
  });

  await adminPage.goto();
  await adminPage.openTab("Restaurant Management");

  await expect(
    page.getByRole("heading", { name: "Restaurant Management" })
  ).toBeVisible();
  await page
    .locator('input[placeholder="Search restaurants, owners, or cities..."]')
    .fill("Roma Garden");
  await expect(page.locator("tr", { hasText: "Roma Garden" })).toBeVisible();
  await expect(page.locator("tr", { hasText: "Harbor Sushi" })).toHaveCount(0);

  await page.locator('tr:has-text("Roma Garden") button[title="Approve"]').click();
  await expect(page.locator("tr", { hasText: "Roma Garden" })).toContainText("Active");
  expect(requestBody?.status).toBe("active");
});
