import test, { expect } from "@playwright/test";
import { Auth } from "../pages/login";
import { Validate } from "../resources/interfaces/global.interface";
import { DataLogin } from "../resources/interfaces/login.interface";
import { getRole } from "../resources/utility/query/role-query";

test.beforeEach("Home", async ({ page }) => {
  await page.goto("/");
});

test.describe("TC POSITIF", async () => {
  test("Login Valid Credential", async ({ page }) => {
    const data: DataLogin = {
      nip: "201843500160",
      password: "adminKU789",
    };
    const validasi: Validate = {
      validateMessage: "",
    };
    const txtLogin = page.getByRole("heading", { name: /Login/ });
    const btnLogout = page.getByRole("button", { name: /Logout/ });
    const login = new Auth(page, data, validasi);
    const resp = await getRole(data.nip);

    await login.inputLogin(resp);
    await btnLogout.click();
    await expect(txtLogin).toBeVisible();
  });

});

test.describe("TC NEGATIF", async () => {
  test("Login Invalid NIP Credential", async ({ page }) => {
    const data: DataLogin = {
      nip: "20184350009",
      password: "adminKU789",
    };
    const validasi: Validate = {
      validateMessage: "User not found.",
    };
    const resp = await getRole(data.nip);
    const input = new Auth(page, data, validasi);

    await input.inputLogin(resp);
    await input.validateInputLogin();
  });

  test("Login Invalid Password Credential", async ({ page }) => {
    const data: DataLogin = {
      nip: "201843500160 ",
      password: "adminku123",
    };
    const validasi: Validate = {
      validateMessage: "Invalid password.",
    };
    const input = new Auth(page, data, validasi);

    await input.inputLogin("");
    await input.validateInputLogin();
  });

  test("Login Empty NIP Credential", async ({ page }) => {
    const data: DataLogin = {
      nip: "",
      password: "adminKU789",
    };
    const validasi: Validate = {
      validateMessage: "NIP is required!",
    };
    const input = new Auth(page, data, validasi);

    await input.inputLogin("");
    await input.validateInputLogin();
  });

  test("Login Empty Password Credential", async ({ page }) => {
    const data: DataLogin = {
      nip: "201843500160",
      password: "",
    };
    const validasi: Validate = {
      validateMessage: "Password is required!",
    };
    const input = new Auth(page, data, validasi);

    await input.inputLogin("");
    await input.validateInputLogin();
  });

  test("Login Empty Credential", async ({ page }) => {
    const data: DataLogin = {
      nip: "",
      password: "",
    };
    const validasi: Validate = {
      validateMessage: "",
    };
    const nipReq: string = "NIP is required!";
    const pwReq: string = "Password is required!";
    const input = new Auth(page, data, validasi);

    await input.inputLogin("");
    await expect(page.getByText(nipReq)).toBeVisible();
    await expect(page.getByText(pwReq)).toBeVisible();
  });

  test("Login NIP Credential > 12 Char", async ({ page }) => {
    const data: DataLogin = {
      nip: "2018435001601",
      password: "adminKU789",
    };
    const validasi: Validate = {
      validateMessage: "NIP harus dibawah 12 karakter.",
    };
    const input = new Auth(page, data, validasi);

    await input.inputLogin("");
    await input.validateInputLogin();
  });
});
