import { expect } from "@playwright/test";
import { test } from "../resources/helper/auth-each.spec";
import { dialogPrompt } from "../resources/utility/app-lib";
import { DataDashboard } from "../resources/interfaces/dashboard.interface";
import { PromptType } from "../resources/types/libType";
import { Validate } from "../resources/interfaces/global.interface";
import { closePool } from "../resources/utility/db";
import { Jenis } from "../pages/jenis";
import {
  dltHardJenis,
  readisDeleteJenis,
} from "../resources/utility/query/jenis-query";

test.describe("TC POSITIF", async () => {
  test("Add One Jenis", async ({ page }) => {
    const data: DataDashboard = {
      dataInput: "Sapu",
    };
    const validasi: Validate = {
      validateMessage: "",
    };

    const txtJenisAset = page.getByRole("heading", { name: /Jenis Aset/ });
    const input = new Jenis(page, data, validasi);

    await expect(txtJenisAset).toBeVisible();
    await input.inputFormJenis("normal");
    await input.validateInputJenis("normal");
  });

  test("Add One and Soft Delete", async ({ page }) => {
    const data: DataDashboard = {
      dataInput: "Suling",
    };
    const message: PromptType = {
      promptMessage: "Data Success Deleted.",
    };
    const validasi: Validate = {
      validateMessage: "",
    };

    const txtJenisAset = page.getByRole("heading", { name: /Jenis Aset/ });
    const btnDelete = page
      .getByRole("row", { name: data.dataInput })
      .getByRole("button")
      .nth(1);
    const input = new Jenis(page, data, validasi);

    await expect(txtJenisAset).toBeVisible();
    await input.inputFormJenis("normal");
    await input.validateInputJenis("normal");
    await expect(btnDelete).toBeVisible();
    await btnDelete.click();
    await dialogPrompt(page, message);
    await expect(
      page.getByRole("row", { name: data.dataInput })
    ).not.toBeVisible();

    const resultRow = await readisDeleteJenis(true);
    if (resultRow.length >= 5) {
      const resp = await dltHardJenis(true);
      expect(resp).toHaveLength(0);
    }
  });

  test("Edit Jenis", async ({ page }) => {
    const data: DataDashboard = {
      dataInput: "Sapu Lidi",
    };
    const validasi: Validate = {
      validateMessage: "",
    };

    const txtJenisAset = page.getByRole("heading", { name: /Jenis Aset/ });
    const edit = new Jenis(page, data, validasi);

    await expect(txtJenisAset).toBeVisible();
    await edit.editFormJenis();
  });

  test("Delete Jenis Data", async ({ page }) => {
    const data: DataDashboard = {
      dataInput: "Sapu Lidi",
    };
    const message: PromptType = {
      promptMessage: "Data Success Deleted.",
    };

    const txtJenisAset = page.getByRole("heading", {
      name: /Jenis Aset/,
    });
    const datas = page.getByRole("row", { name: data.dataInput });
    const btnDelete = datas.getByRole("button").nth(2);

    await expect(txtJenisAset).toBeVisible();
    await expect(datas).toBeVisible();
    await expect(btnDelete).toBeVisible();
    await btnDelete.click();
    await dialogPrompt(page, message);
    await expect(datas).not.toBeVisible();
  });
});

test.describe("TC NEGATIF", async () => {
  test("Empty Jenis", async ({ page }) => {
    const data: DataDashboard = {
      dataInput: "",
    };
    const validasi: Validate = {
      validateMessage: "Jenis aset is required!",
    };

    const txtJenisAset = page.getByRole("heading", { name: /Jenis Aset/ });
    const input = new Jenis(page, data, validasi);

    await expect(txtJenisAset).toBeVisible();
    await input.inputFormJenis("empty");
    await input.validateInputJenis("empty");
  });

  test("Input With Angka", async ({ page }) => {
    const data: DataDashboard = {
      dataInput: "P2en184s8i0l34",
    };
    const validasi: Validate = {
      validateMessage: "Jenis hanya boleh berisi",
    };

    const txtJenisAset = page.getByRole("heading", { name: /Jenis Aset/ });
    const input = new Jenis(page, data, validasi);

    await expect(txtJenisAset).toBeVisible();
    await input.inputFormJenis("invalid");
    await input.validateInputJenis("invalid");
  });

  test("Input With Unik Karakter", async ({ page }) => {
    const data: DataDashboard = {
      dataInput: "Pe@n!&*s()il_-=",
    };
    const validasi: Validate = {
      validateMessage: "Jenis hanya boleh berisi",
    };

    const txtJenisAset = page.getByRole("heading", { name: /Jenis Aset/ });
    const input = new Jenis(page, data, validasi);

    await expect(txtJenisAset).toBeVisible();
    await input.inputFormJenis("invalid");
    await input.validateInputJenis("invalid");
  });

  test("Input More Than Length", async ({ page }) => {
    const data: DataDashboard = {
      dataInput: "qwertyuiop asdfghjklz xcvbnmqwer tyuiopasdf ghjklzxcvb nm",
    };
    const validasi: Validate = {
      validateMessage: "Maksimal 50 karakter",
    };

    const txtJenisAset = page.getByRole("heading", { name: /Jenis Aset/ });
    const input = new Jenis(page, data, validasi);

    await expect(txtJenisAset).toBeVisible();
    await input.inputFormJenis("length");
    await input.validateInputJenis("length");
  });
});
