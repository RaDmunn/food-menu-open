import { expect, test } from "@playwright/test";
import { HomePage } from "../pages/home.page";

test("TC-01 Головна сторінка відображає ключові елементи, перемикає мову та відкриває mobile menu", async ({
  page,
}) => {
  const homePage = new HomePage(page);

  await homePage.goto();

  await expect(homePage.requestDemoLink).toBeVisible();
  await homePage.selectLanguage("RO");
  await expect(homePage.languageTrigger).toContainText("RO");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(homePage.heroTitle).toBeVisible();
  await homePage.openMobileMenu();
  await page.locator(".header-mobile__backdrop").click();
  await expect(homePage.mobileMenuPanel).toBeHidden();
});
