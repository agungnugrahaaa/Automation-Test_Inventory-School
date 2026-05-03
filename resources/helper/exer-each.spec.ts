import { test as base, expect } from "@playwright/test";

export const test = base.extend({
  page: async ({ page }, use) => {
    await page.goto("https://automationexercise.com/");

    const header = page.getByRole("heading", { name: "Features Items" });
    const home = page.getByRole('link', {name: /Home/})

    await expect(header).toBeVisible();
    await expect(home).toBeVisible()
    // await expect(home.nth(1)).toHaveCSS("color", "orange");
  },
});
