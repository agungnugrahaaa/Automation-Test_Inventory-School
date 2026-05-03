import { expect } from "@playwright/test";
import { test } from "../resources/helper/auth-each.spec";
import { DataStok } from "../resources/interfaces/stok.interface";
import { Validate } from "../resources/interfaces/global.interface";
import {
  dialogPrompt,
  generateAsetID,
  getRealDate,
} from "../resources/utility/app-lib";
import { Stok } from "../pages/stok";
import {
  dltHardStok,
  getCountAllStok,
  isdeleteStok,
} from "../resources/utility/query/stok-query";
import { PromptType } from "../resources/types/libType";

test.beforeEach("Navigate to Stok", async ({ page }) => {
  const aset = page.locator(".container ul li:nth-of-type(2)", {
    hasText: "Aset",
  });
  const menuDiv = aset.locator('div[role="menu"]');
  const stok = menuDiv.locator('a[href="/stok"]');

  await aset.click();
  const classList = await menuDiv.getAttribute("class");
  if (classList?.includes("show")) {
    await expect(stok).toHaveText(/Stok/);
    await stok.click();
    await expect(page).toHaveURL(/\/stok$/);
  }
});

test.describe("TC POSITIF", async () => {
  test("1. Add Stok Valid Input", async ({ page }) => {
    const rslt = Math.round(Math.random() * 20);
    const jenisAset: string = rslt % 2 ? "Kursi Murid" : "Meja Murid";
    const month_purchase: string = await getRealDate();

    const data: DataStok = {
      jenis_aset: jenisAset,
      kategori_aset: "Alat Kelas",
      tanggal_beli: month_purchase,
      kondisi: "Bagus",
    };
    const validasi: Validate = {
      validateMessage: "",
    };
    const result = generateAsetID(data.jenis_aset);
    const id_aset = result.slice(0, 3) + "-" + result.slice(3);
    const input = new Stok(page, data, id_aset, validasi);

    await input.inputStok();
    await input.validasiInput();
  });

  test("2. Add Stok and Soft Delete", async ({ page }) => {
    const rslt = Math.round(Math.random() * 20);
    const jenisAset: string = rslt % 2 ? "Kursi Murid" : "Meja Murid";
    const month_purchase: string = await getRealDate();

    const data: DataStok = {
      jenis_aset: jenisAset,
      kategori_aset: "Alat Kelas",
      tanggal_beli: month_purchase,
      kondisi: "Bagus",
    };
    const validasi: Validate = {
      validateMessage: "",
    };
    const message: PromptType = {
      promptMessage: "Data Success Deleted.",
    };

    const result = generateAsetID(data.jenis_aset);
    const id_aset = result.slice(0, 3) + "-" + 3;
    const input = new Stok(page, data, id_aset, validasi);

    await input.inputStok();
    await input.validasiInput();

    await page.waitForTimeout(1500);
    await page
      .getByRole("row", { name: id_aset })
      .getByRole("button")
      .nth(1)
      .click();
    await dialogPrompt(page, message);

    const resultRow = await isdeleteStok(true, false);
    if (resultRow.length >= 5) {
      const resp = await dltHardStok(true, false);
      expect(resp).toHaveLength(0);
    }
  });

  test("3. Edit ID Aset Stok Valid Input", async ({ page }) => {
    const resultData = await isdeleteStok(false, false);

    const data: DataStok = {
      jenis_aset: resultData[0].nama_jenis,
      kategori_aset: resultData[0].nama_kategori,
      tanggal_beli: resultData[0].tgl_pembelian,
      kondisi: resultData[0].kondisi,
    };
    const validasi: Validate = {
      validateMessage: "",
    };

    const btnEdit = page
      .getByRole("row", { name: resultData[0].aset_id })
      .getByRole("button")
      .nth(0);
    const result = generateAsetID(data.jenis_aset);
    const id_aset = result.slice(0, 3) + "-" + result.slice(3);
    const edit = new Stok(page, data, id_aset, validasi);

    await expect(btnEdit).toBeVisible();
    await btnEdit.click();
    await edit.editStok("aset id");
    await edit.validasiEdit();
  });

  test("4. Edit Kondisi Aset Stok Valid Input", async ({ page }) => {
    const resultData = await isdeleteStok(false, false);

    const data: DataStok = {
      jenis_aset: resultData[0].nama_jenis,
      kategori_aset: resultData[0].nama_kategori,
      tanggal_beli: resultData[0].tgl_pembelian,
      kondisi: "Rusak",
    };
    const validasi: Validate = {
      validateMessage: "",
    };
    const idAset: string = resultData[0].aset_id;
    const btnEdit = page
      .getByRole("row", { name: idAset })
      .getByRole("button")
      .nth(0);
    const edit = new Stok(page, data, idAset, validasi);

    await expect(btnEdit).toBeVisible();
    await btnEdit.click();
    await edit.editStok("kondisi");
    await edit.validasiEdit();
  });

  test("5. Delete Hard Stok Input", async ({ page }) => {
    const resultRow = await isdeleteStok(false, false);

    const existData = page.getByRole("row", { name: resultRow[0].aset_id });
    const btnDelete = existData.getByRole("button").nth(2);

    const message: PromptType = {
      promptMessage: "Data Success Deleted.",
    };

    await expect(existData).toBeVisible();
    await expect(btnDelete).toBeVisible();
    await btnDelete.click();
    await dialogPrompt(page, message);
    await page.waitForTimeout(1200);
    await expect(existData).not.toBeVisible();
  });
});

test.describe("TC NEGATIF", async () => {
  test("6. Empty Data Input", async ({ page }) => {
    const btnAdd = page.getByRole("button", { name: "Tambah" });
    const ttlInput = page.getByRole("heading", { name: "Input Stok Aset" });
    const btnSubmit = page.getByRole("button", { name: "Submit" });
    const btnCancel = page.getByRole("button", { name: "Cancel" });

    await expect(btnAdd).toBeVisible();
    await btnAdd.click();
    await expect(ttlInput).toBeVisible();
    await btnSubmit.click();

    await expect(page.getByText(/Jenis aset is required!/)).toBeVisible();
    await expect(page.getByText(/Kategori aset is required!/)).toBeVisible();
    await expect(page.getByText(/Id aset is required!/)).toBeVisible();
    await expect(
      page.getByText(/Tanggal Pembelian aset is required!/)
    ).toBeVisible();
    await expect(page.getByText(/Kondisi aset is required!/)).toBeVisible();

    await btnCancel.click();
  });

  test("7. Invalid Length Aset id", async ({ page }) => {
    const data: DataStok = {
      jenis_aset: "Kursi Murid",
      kategori_aset: "Alat Kelas",
      tanggal_beli: "20251001",
      kondisi: "Bagus",
    };
    const validasi: Validate = {
      validateMessage: "Maksimal 10 karakter",
    };

    const input = new Stok(page, data, "zxcasdqwe-1234567890", validasi);

    const resultBfr = await getCountAllStok(false, false);

    await input.inputStok();
    expect(page.getByText(validasi.validateMessage)).toBeVisible();
    await page.getByRole("button", { name: "Cancel" }).click();

    const resultAft = await getCountAllStok(false, false);
    expect(resultBfr).toEqual(resultAft);
  });

  test("8. Invalid Karakter Input Aset id", async ({ page }) => {
    const data: DataStok = {
      jenis_aset: "Kursi Murid",
      kategori_aset: "Alat Kelas",
      tanggal_beli: "20250908",
      kondisi: "Bagus",
    };
    const validasi: Validate = {
      validateMessage: "ID Aset tidak valid!",
    };

    const input = new Stok(page, data, "(KRS-)165%", validasi);

    await input.inputStok();
    expect(page.getByText(validasi.validateMessage)).toBeVisible();
    await page.getByRole("button", { name: "Cancel" }).click();
  });

  test("9. Invalid Duplikat (-) Input Aset id", async ({ page }) => {
    const data: DataStok = {
      jenis_aset: "Kursi Murid",
      kategori_aset: "Alat Kelas",
      tanggal_beli: "20250908",
      kondisi: "Bagus",
    };
    const validasi: Validate = {
      validateMessage: "ID Aset tidak valid!",
    };

    const input = new Stok(page, data, "KRS--789", validasi);

    await input.inputStok();
    expect(page.getByText(validasi.validateMessage)).toBeVisible();
    await page.getByRole("button", { name: "Cancel" }).click();
  });
});
