import { expect } from "@playwright/test";
import { test } from "../resources/helper/auth-each.spec";
import {
  DataPurchase,
  DataSearch,
} from "../resources/interfaces/purchase.interface";
import { Validate } from "../resources/interfaces/global.interface";
import { formatTanggalInput } from "../resources/utility/fomat_tanggal";
import { Purchase } from "../pages/purchase";
import { dialogPrompt, getRealDate } from "../resources/utility/app-lib";
import {
  dltHardPurchase,
  readPurchaseData,
} from "../resources/utility/query/purchase-query";
import { PromptType } from "../resources/types/libType";

test.beforeEach("NAVIGATE PURHCASE", async ({ page }) => {
  const menuPurch = page.locator("a[href='/pembelian']");
  const ttlPurch = page.getByRole("heading", { name: "Tabel Pembelian" });
  const ttlInputPurch = page.getByRole("heading", {
    name: "Form Input Pembelian",
  });

  await expect(menuPurch).toBeVisible();
  await menuPurch.click();
  await expect(ttlPurch).toBeVisible();
  await expect(ttlInputPurch).toBeVisible();
});

test.describe("TC POSITIF", async () => {
  test("Valid Add Purchase", async ({ page }) => {
    const month_purchase: string = await getRealDate();

    const purchaseData: DataPurchase = {
      jenis_id: "Meja Guru",
      kategori_id: "Alat Kelas",
      jumlah: "6",
      tgl_beli: month_purchase,
      kondisi: "Bagus",
    };
    const validasi: Validate = {
      validateMessage: "",
    };
    const searchData: DataSearch = {
      tanggal_awal: "",
      tanggal_akhir: "",
    };

    const input = new Purchase(page, purchaseData, validasi, searchData);

    await input.inputPurchase();
    await input.validateInputPurchase();
  });

  test("Valid Edit Jumlah Purchase", async ({ page }) => {
    const resultData = await readPurchaseData(false);

    const purchaseData: DataPurchase = {
      jenis_id: resultData[2].nama_jenis,
      kategori_id: resultData[2].nama_kategori,
      jumlah: "9",
      tgl_beli: resultData[2].tgl_beli,
      kondisi: resultData[2].kondisi,
    };
    const validasi: Validate = {
      validateMessage: "",
    };
    const searchData: DataSearch = {
      tanggal_awal: "",
      tanggal_akhir: "",
    };

    const edit = new Purchase(page, purchaseData, validasi, searchData);

    await edit.editPurchase("jumlah", resultData[2].jumlah);
    await edit.validateEditPurchase("jumlah");
  });

  test("Valid Edit Kondisi Purchase", async ({ page }) => {
    const resultData = await readPurchaseData(false);

    const purchaseData: DataPurchase = {
      jenis_id: resultData[2].nama_jenis,
      kategori_id: resultData[2].nama_kategori,
      jumlah: resultData[2].jumlah,
      tgl_beli: resultData[2].tgl_beli,
      kondisi: "Rusak",
    };
    const validasi: Validate = {
      validateMessage: "",
    };
    const searchData: DataSearch = {
      tanggal_awal: "",
      tanggal_akhir: "",
    };

    const edit = new Purchase(page, purchaseData, validasi, searchData);

    await edit.editPurchase("kondisi", purchaseData.jumlah);
    await edit.validateEditPurchase("kondisi");
  });

  test("Delete Permanent Purchase", async ({ page }) => {
    const resultData = await readPurchaseData(false);

    const data: DataPurchase = {
      jenis_id: resultData[2].nama_jenis,
      kategori_id: resultData[2].nama_kategori,
      jumlah: resultData[2].jumlah,
      tgl_beli: resultData[2].tgl_beli,
      kondisi: resultData[2].kondisi,
    };
    const message: PromptType = {
      promptMessage: "Data Success Deleted.",
    };

    const existData = page.getByRole("cell", { name: data.jenis_id });
    const btnDelete = page.getByRole("row", { name: data.jenis_id }).getByRole("button").nth(2);

    await expect(existData).toBeVisible();
    await expect(btnDelete).toBeVisible();
    await btnDelete.click();
    await dialogPrompt(page, message);
    await expect(existData).not.toBeVisible();
  });

  test("Valid Add & Soft Delete", async ({ page }) => {
    const month_purchase: string = await getRealDate();

    const purchaseData: DataPurchase = {
      jenis_id: "Gitar",
      kategori_id: "Alat Musik",
      jumlah: "2",
      tgl_beli: month_purchase,
      kondisi: "Bagus",
    };
    const validasi: Validate = {
      validateMessage: "",
    };
    const searchData: DataSearch = {
      tanggal_awal: "",
      tanggal_akhir: "",
    };
    const message: PromptType = {
      promptMessage: "Data Success Deleted.",
    };

    const btnDelete = page
      .getByRole("row", { name: purchaseData.jenis_id })
      .getByRole("button")
      .nth(1);
    const input = new Purchase(page, purchaseData, validasi, searchData);

    await input.inputPurchase();
    await input.validateInputPurchase();

    await page.waitForTimeout(2000);
    await expect(btnDelete).toBeVisible();
    await btnDelete.click();
    await dialogPrompt(page, message);
    await expect(
      page.getByRole("row", { name: purchaseData.jenis_id })
    ).not.toBeVisible();

    await page.waitForTimeout(1500);
    const resultRow = await readPurchaseData(true);
    if (resultRow.length >= 5) {
      const resp = await dltHardPurchase(true);
      expect(resp).toHaveLength(0);
    }
  });

  test("Search Tanggal Beli", async ({ page }) => {
    const search = page.getByText("Search");
    const tgl_awal: string = formatTanggalInput("20251001");
    const tgl_akhir: string = formatTanggalInput("20251008");
    const purchaseData: DataPurchase = {
      jenis_id: "",
      kategori_id: "",
      jumlah: "",
      tgl_beli: "",
      kondisi: "",
    };
    const validasi: Validate = {
      validateMessage: "",
    };
    const searchData: DataSearch = {
      tanggal_awal: tgl_awal,
      tanggal_akhir: tgl_akhir,
    };
    const searchPurchase = new Purchase(
      page,
      purchaseData,
      validasi,
      searchData
    );

    await expect(search).toBeVisible();
    await search.click();
    await expect(page.getByLabel("Tanggal Awal")).toBeVisible();
    await expect(page.getByLabel("Tanggal Akhir")).toBeVisible();

    await searchPurchase.searchPurchase();
  });
});

test.describe("TC NEGATIF", async () => {
  test("Empty Field Purchase", async ({ page }) => {
    const btnSubmit = page.getByRole("button", { name: "Submit" });

    await expect(
      page.getByRole("heading", { name: "Form Input Pembelian" })
    ).toBeVisible();
    await expect(btnSubmit).toBeVisible();
    await btnSubmit.click();

    await expect(page.getByText(/Jenis is required/)).toBeVisible();
    await expect(page.getByText(/Kategori is required/)).toBeVisible();
    await expect(page.getByText(/Jumlah is required/)).toBeVisible();
    await expect(page.getByText(/Tanggal Beli is required/)).toBeVisible();
    await expect(page.getByText(/Kondisi is required/)).toBeVisible();
  });

  test("Empty Jenis Aset", async ({ page }) => {
    const purchaseData: DataPurchase = {
      jenis_id: "",
      kategori_id: "Alat Musik",
      jumlah: "9",
      tgl_beli: "20250916",
      kondisi: "Bagus",
    };
    const validasi: Validate = {
      validateMessage: "Jenis is required",
    };
    const searchData: DataSearch = {
      tanggal_awal: "",
      tanggal_akhir: "",
    };

    const input = new Purchase(page, purchaseData, validasi, searchData);
    await input.inputPurchase("empty jenis");
    await input.validateInputPurchase();
  });

  test("Empty Kategori Aset", async ({ page }) => {
    const purchaseData: DataPurchase = {
      jenis_id: "Meja Guru",
      kategori_id: "",
      jumlah: "9",
      tgl_beli: "20250916",
      kondisi: "Bagus",
    };
    const validasi: Validate = {
      validateMessage: "Kategori is required",
    };
    const searchData: DataSearch = {
      tanggal_awal: "",
      tanggal_akhir: "",
    };

    const input = new Purchase(page, purchaseData, validasi, searchData);
    await input.inputPurchase("empty kategori");
    await input.validateInputPurchase();
  });

  test("Empty Jumalh Aset", async ({ page }) => {
    const purchaseData: DataPurchase = {
      jenis_id: "Meja Guru",
      kategori_id: "Alat Kelas",
      jumlah: "",
      tgl_beli: "20250916",
      kondisi: "Bagus",
    };
    const validasi: Validate = {
      validateMessage: "Jumlah is required",
    };
    const searchData: DataSearch = {
      tanggal_awal: "",
      tanggal_akhir: "",
    };

    const input = new Purchase(page, purchaseData, validasi, searchData);
    await input.inputPurchase();
    await input.validateInputPurchase();
  });

  test("Empty Tanggal Beli Aset", async ({ page }) => {
    const purchaseData: DataPurchase = {
      jenis_id: "Meja Guru",
      kategori_id: "Alat Kelas",
      jumlah: "9",
      tgl_beli: "",
      kondisi: "Bagus",
    };
    const validasi: Validate = {
      validateMessage: "Tanggal Beli is required",
    };
    const searchData: DataSearch = {
      tanggal_awal: "",
      tanggal_akhir: "",
    };

    const input = new Purchase(page, purchaseData, validasi, searchData);
    await input.inputPurchase();
    await input.validateInputPurchase();
  });

  test("Empty Kondisi Aset", async ({ page }) => {
    const purchaseData: DataPurchase = {
      jenis_id: "Meja Guru",
      kategori_id: "Alat Kelas",
      jumlah: "9",
      tgl_beli: "20250916",
      kondisi: "",
    };
    const validasi: Validate = {
      validateMessage: "Kondisi is required",
    };
    const searchData: DataSearch = {
      tanggal_awal: "",
      tanggal_akhir: "",
    };

    const input = new Purchase(page, purchaseData, validasi, searchData);
    await input.inputPurchase("empty kondisi");
    await input.validateInputPurchase();
  });
});
