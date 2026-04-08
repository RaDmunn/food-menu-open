import type { Page } from "@playwright/test";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  restaurants?: string[];
}

export async function seedSession(
  page: Page,
  user: SessionUser,
  token = "demo-token"
) {
  // Seed localStorage before the app code runs so client-side guards behave
  // exactly as they would after a real login.
  await page.addInitScript(
    ({ currentUser, authToken }) => {
      window.localStorage.setItem("user", JSON.stringify(currentUser));
      window.localStorage.setItem("token", authToken);
    },
    { currentUser: user, authToken: token }
  );
}
