import { expect, test } from "@playwright/test";
import {
  adminToken,
  createAdminUser,
  createOwnerRestaurants,
  createOwnerUser,
  ownerToken,
} from "../fixtures/mockData";
import { AuthPage } from "../pages/auth.page";
import { fulfillJson } from "../utils/http";

test("TC-02 Реєстрація блокується при різних паролях", async ({ page }) => {
  const authPage = new AuthPage(page);
  let apiCalled = false;

  await page.route(/\/api\/auth$/, async (route) => {
    apiCalled = true;
    await fulfillJson(route, {});
  });

  await authPage.goto();
  await authPage.openSignUp();
  await authPage.register({
    name: "Test User",
    email: "test.user@example.com",
    password: "Password123!",
    confirmPassword: "Password321!",
  });

  await expect(authPage.errorBanner).toHaveText("Passwords do not match");
  expect(apiCalled).toBe(false);
});

test("TC-03 Невдалий вхід показує повідомлення про помилку", async ({ page }) => {
  const authPage = new AuthPage(page);

  await page.route(/\/api\/auth$/, async (route) => {
    await fulfillJson(route, { error: "Invalid credentials" }, 401);
  });

  await authPage.goto();
  await authPage.login("wrong@example.com", "WrongPassword!");

  await expect(authPage.errorBanner).toHaveText("Invalid credentials");
  await expect(page).toHaveURL(/\/auth$/);
});

test("TC-04 Успішний вхід власника ресторану перенаправляє в кабінет користувача", async ({
  page,
}) => {
  const authPage = new AuthPage(page);
  const ownerUser = createOwnerUser();
  const restaurants = createOwnerRestaurants();

  await page.route(/\/api\/auth$/, async (route) => {
    await fulfillJson(route, {
      token: ownerToken,
      user: ownerUser,
    });
  });

  await page.route(/\/api\/restaurants\?my=true$/, async (route) => {
    await fulfillJson(route, { restaurants });
  });

  await page.route(/\/api\/menu\?my=true$/, async (route) => {
    await fulfillJson(route, { menus: [] });
  });

  await page.route(/\/api\/menu\/categories\?restaurant=rest-1$/, async (route) => {
    await fulfillJson(route, { categories: [] });
  });

  await authPage.goto();
  await authPage.login(ownerUser.email, "Password123!");

  await expect(page).toHaveURL(/\/user$/);
  await expect(page.getByRole("heading", { name: "Restaurant Dashboard" })).toBeVisible();

  const token = await page.evaluate(() => window.localStorage.getItem("token"));
  expect(token).toBe(ownerToken);
});

test("TC-05 Успішна реєстрація адміністратора відкриває admin dashboard", async ({
  page,
}) => {
  const authPage = new AuthPage(page);
  const adminUser = createAdminUser();

  await page.route(/\/api\/auth$/, async (route) => {
    await fulfillJson(
      route,
      {
        token: adminToken,
        user: adminUser,
      },
      201
    );
  });

  await page.route(/\/api\/admin\/overview$/, async (route) => {
    await fulfillJson(route, {
      users: { total: 0, active: 0, admins: 0, owners: 0, newThisMonth: 0 },
      restaurants: {
        total: 0,
        active: 0,
        pending: 0,
        suspended: 0,
        newThisMonth: 0,
      },
      menus: { total: 0, active: 0, newThisMonth: 0 },
      recentActivity: {
        newUsers: [],
        newRestaurants: [],
        pendingApprovals: [],
      },
    });
  });

  await authPage.goto();
  await authPage.openSignUp();
  await authPage.register({
    name: adminUser.name,
    email: adminUser.email,
    role: "Admin",
    password: "AdminPass123!",
    confirmPassword: "AdminPass123!",
  });

  await expect(page).toHaveURL(/\/admin$/);
  await expect(page.getByRole("heading", { name: "Admin Dashboard" })).toBeVisible();
});
