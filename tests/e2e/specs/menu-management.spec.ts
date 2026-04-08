import { expect, test } from "@playwright/test";
import {
  createMenuManagementMenu,
  createOwnerUser,
  ownerToken,
} from "../fixtures/mockData";
import { MenuManagementPage } from "../pages/menu-management.page";
import { fulfillJson } from "../utils/http";
import { seedSession } from "../utils/session";

test("TC-10 Власник може додати секцію до меню", async ({ page }) => {
  const menuPage = new MenuManagementPage(page);
  let menuState = createMenuManagementMenu();
  let requestBody: Record<string, unknown> | undefined;

  await seedSession(page, createOwnerUser(), ownerToken);

  await page.route(/\/api\/menu\/menu-1$/, async (route) => {
    await fulfillJson(route, { menu: menuState });
  });

  await page.route(/\/api\/menu\/sections$/, async (route) => {
    requestBody = route.request().postDataJSON() as Record<string, unknown>;
    menuState = {
      ...menuState,
      sections: [
        {
          name: "Desserts",
          description: "House desserts and pastries.",
          categories: [],
          isActive: true,
          sortOrder: 2,
        },
      ],
    };

    await fulfillJson(route, { message: "Section created" }, 201);
  });

  await menuPage.goto("menu-1");
  await expect(page.getByText("No sections yet")).toBeVisible();
  await menuPage.openCreateSectionForm();
  await menuPage.fillSectionForm({
    name: "Desserts",
    description: "House desserts and pastries.",
    sortOrder: 2,
  });
  await menuPage.submitSection();

  await expect(page.getByText("Desserts")).toBeVisible();
  expect(requestBody?.sectionName).toBe("Desserts");
});
