import { test as base, expect } from "@playwright/test";
import { Auth } from "../../pages/login";
import { DataLogin } from "../interfaces/login.interface";
import { Validate } from "../interfaces/global.interface";

export const test = base.extend({
  page: async ({ page }, use) => {
    await page.goto("/");

    // LOGIN
    const txtLogin = page.getByRole("heading", { name: /Login/ });
    const akun = page.getByText(/Nugraha/).nth(0);
    const btnLogout = page.getByRole("button", { name: /Logout/ });

    const data: DataLogin = {
      nip: "201843500160",
      password: "adminKU789",
    };
    const validasi: Validate = {
      validateMessage: "",
    };
    const login = new Auth(page, data, validasi);

    await login.inputLogin("Admin");
    await expect(akun).toBeVisible();

    // TEST CASE
    await use(page);

    // LOGOUT
    await expect(btnLogout).toBeVisible();
    await btnLogout.click();

    await expect(txtLogin).toBeVisible();
  },
});
