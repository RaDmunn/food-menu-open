import type { Route } from "@playwright/test";

export async function fulfillJson(
  route: Route,
  payload: unknown,
  status = 200
) {
  await route.fulfill({
    status,
    contentType: "application/json; charset=utf-8",
    body: JSON.stringify(payload),
  });
}
