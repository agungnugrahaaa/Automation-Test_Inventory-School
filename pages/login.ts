import { expect, Page } from "@playwright/test";
import { DataLogin, FieldLogin } from "../resources/interfaces/login.interface";
import { Validate } from "../resources/interfaces/global.interface";

export class Auth {
  private page: Page;
  private field: FieldLogin;
  private data: DataLogin;
  private validasi: Validate;

  constructor(page: Page, data: DataLogin, validasi: Validate) {
    this.page = page;
    this.field = {
      nipLocator: "input#nip",
      passwordLocator: "input#password_hash",
      loginLocator: "Login",
    };
    this.data = data;
    this.validasi = validasi;
  }

  async inputLogin(role: string) {
    const { page, field, data } = this;

    const txtLogin = page.getByRole("heading", { name: /Login/ });
    const nipForm = page.locator(field.nipLocator);
    const passwordForm = page.locator(field.passwordLocator);
    const btnLogin = page.getByRole("button", { name: field.loginLocator });

    await expect(txtLogin).toBeVisible();
    await expect(nipForm).toBeVisible();
    await nipForm.fill(data.nip);
    await expect(passwordForm).toBeVisible();
    await passwordForm.fill(data.password);
    await btnLogin.click();

    if (role === "Admin") {
      await expect(page).toHaveURL(/.*\/dashboard/);
    } else if (role === "Staff") {
      await expect(page).toHaveURL(/.*\/dash\/staff\//);
    } else {
      await expect(page).toHaveURL("/");
    }
  }

  async validateInputLogin() {
    const { page, validasi } = this;

    await expect(page.getByText(validasi.validateMessage)).toBeVisible();
  }
}
