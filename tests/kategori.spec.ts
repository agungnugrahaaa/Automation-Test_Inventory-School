import { expect } from "@playwright/test";
import { test } from "../resources/helper/auth-each.spec";
import { dialogPrompt } from "../resources/utility/app-lib";
import { Kategori } from "../pages/kategori";
import { DataDashboard } from "../resources/interfaces/dashboard.interface";
import { Validate } from "../resources/interfaces/global.interface";
import { PromptType } from "../resources/types/libType";
import {
  dltHardKategori,
  readisDeleteKategori,
} from "../resources/utility/query/kategori-query";

test.describe("TC POSITIF", async () => {
  test("Add Valid Category", async ({ page }) => {
    const data: DataDashboard = {
      dataInput: "Alat Tulis",
    };
    const validasi: Validate = {
      validateMessage: "",
    };

    const txtKategoriAset = page.getByRole("heading", {
      name: /Kategori Aset/,
    });

    await expect(txtKategoriAset).toBeVisible();

    const input = new Kategori(page, data, validasi);
    await input.inputFormKategori("valid");
    await input.validateInputKategori("valid");
  });

  test("Add Valid and Soft Delete Category", async ({ page }) => {
    const data: DataDashboard = {
      dataInput: "Alat Ibadah",
    };
    const message: PromptType = {
      promptMessage: "Data success deleted.",
    };
    const validasi: Validate = {
      validateMessage: "",
    };

    const txtKategoriAset = page.getByRole("heading", {
      name: /Kategori Aset/,
    });
    const dataExist = page.getByRole("row", { name: data.dataInput });
    const btnSoftDel = dataExist.getByRole("button").nth(1);
    const input = new Kategori(page, data, validasi);

    await expect(txtKategoriAset).toBeVisible();
    await input.inputFormKategori("valid");
    await input.validateInputKategori("valid");
    await page.waitForTimeout(2000);
    await expect(btnSoftDel).toBeVisible();
    await btnSoftDel.click();
    await dialogPrompt(page, message);
    await expect(dataExist).not.toBeVisible();

    const resultRow = await readisDeleteKategori(true);
    if (resultRow.length >= 5) {
      const resp = await dltHardKategori(true);
      expect(resp).toHaveLength(0);
    }
  });

  test("Edit Valid Category", async ({ page }) => {
    const data: DataDashboard = {
      dataInput: "Tulis",
    };
    const validasi: Validate = {
      validateMessage: "",
    };

    const txtKategoriAset = page.getByRole("heading", {
      name: /Kategori Aset/,
    });
    const edit = new Kategori(page, data, validasi);

    await expect(txtKategoriAset).toBeVisible();
    await edit.editFormDashKategori();
    await edit.validateEditKategori();
  });

  test("Delete Category Data", async ({ page }) => {
    const data: DataDashboard = {
      dataInput: "Tulis",
    };
    const message: PromptType = {
      promptMessage: "Data success deleted.",
    };

    const txtKategoriAset = page.getByRole("heading", {
      name: /Kategori Aset/,
    });
    const datas = page.getByRole("row", { name: data.dataInput });
    const btnDelete = datas.getByRole("button").nth(2);

    await expect(txtKategoriAset).toBeVisible();
    await expect(datas).toBeVisible();
    await expect(btnDelete).toBeVisible();
    await btnDelete.click();
    await dialogPrompt(page, message);
    await expect(datas).not.toBeVisible();
  });
});

test.describe("TC NEGATIF", async () => {
  test("Empty Category", async ({ page }) => {
    const data: DataDashboard = {
      dataInput: "",
    };
    const validasi: Validate = {
      validateMessage: "Kategori aset is required!",
    };

    const txtKategoriAset = page.getByRole("heading", {
      name: /Kategori Aset/,
    });
    const input = new Kategori(page, data, validasi);

    await expect(txtKategoriAset).toBeVisible();
    await input.inputFormKategori("empty");
    await input.validateInputKategori("empty");
  });

  test("Input With Angka", async ({ page }) => {
    const data: DataDashboard = {
      dataInput: "Al65a2t9 Mu0s8i12k",
    };
    const validasi: Validate = {
      validateMessage: "Kategori hanya boleh berisi",
    };

    const txtKategoriAset = page.getByRole("heading", {
      name: /Kategori Aset/,
    });
    const input = new Kategori(page, data, validasi);

    await expect(txtKategoriAset).toBeVisible();
    await input.inputFormKategori("invalid");
    await input.validateInputKategori("invalid");
  });

  test("Input With Unik Karakter", async ({ page }) => {
    const data: DataDashboard = {
      dataInput: "Al%a^t (M)us=i+k-_",
    };
    const validasi: Validate = {
      validateMessage: "Kategori hanya boleh berisi",
    };

    const txtKategoriAset = page.getByRole("heading", {
      name: /Kategori Aset/,
    });
    const input = new Kategori(page, data, validasi);

    await expect(txtKategoriAset).toBeVisible();
    await input.inputFormKategori("invalid");
    await input.validateInputKategori("invalid");
  });

  test("Input More Than Length", async ({ page }) => {
    const data: DataDashboard = {
      dataInput: "qwertyuiop asdfghjklz xcvbnmqwer tyuiopasdf ghjklzxcvb nm",
    };
    const validasi: Validate = {
      validateMessage: "Maksimal 50 karakter",
    };

    const txtKategoriAset = page.getByRole("heading", {
      name: /Kategori Aset/,
    });
    const input = new Kategori(page, data, validasi);

    await expect(txtKategoriAset).toBeVisible();
    await input.inputFormKategori("length");
    await input.validateInputKategori("length");
  });
});
