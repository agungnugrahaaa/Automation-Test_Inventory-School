import { expect, Page } from "@playwright/test";
import {
  DataPurchase,
  DataSearch,
  FieldPurchase,
  FieldSearch,
} from "../resources/interfaces/purchase.interface";
import {
  formatTanggalInput,
  formatTanggalTable,
} from "../resources/utility/fomat_tanggal";
import { Validate } from "../resources/interfaces/global.interface";

export class Purchase {
  private page: Page;
  private purchaseField: FieldPurchase;
  private purchaseData: DataPurchase;
  private validasi: Validate;
  private searchField: FieldSearch;
  private searchData: DataSearch;

  constructor(
    page: Page,
    purchaseData: DataPurchase,
    validasi: Validate,
    searchData: DataSearch
  ) {
    this.page = page;
    this.purchaseField = {
      jenis_id: "#jenis_id",
      kategori_id: "#kategori_id",
      jumlah: "#jumlah",
      tgl_beli: "#tgl_beli",
      kondisi: "#kondisi",
    };
    this.purchaseData = purchaseData;
    this.validasi = validasi;
    this.searchField = {
      tanggal_awal: "#tgl_awal",
      tanggal_akhir: "#tgl_akhir",
      btnCari: "Cari",
      tabel: ".table tbody tr",
    };
    this.searchData = searchData;
  }

  async inputPurchase(cases?: string) {
    const { page, purchaseField, purchaseData } = this;

    const ttlInput = page.getByRole("heading", {
      name: "Form Input Pembelian",
    });

    const jenisAset = page.selectOption(purchaseField.jenis_id, {
      label: purchaseData.jenis_id,
    });
    const kategoriAset = page.selectOption(purchaseField.kategori_id, {
      label: purchaseData.kategori_id,
    });
    const jumlah = page.locator(purchaseField.jumlah);
    const tanggalBeli = page.locator(purchaseField.tgl_beli);
    const kondisi = page.selectOption(purchaseField.kondisi, {
      label: purchaseData.kondisi,
    });
    const convert_tglBeli = formatTanggalInput(purchaseData.tgl_beli);

    await expect(ttlInput).toBeVisible();
    if (cases !== "empty jenis") {
      await jenisAset;
    }
    if (cases !== "empty kategori") {
      await kategoriAset;
    }
    purchaseData.jumlah && (await jumlah.fill(purchaseData.jumlah));
    purchaseData.tgl_beli && (await tanggalBeli.fill(convert_tglBeli));
    if (cases !== "empty kondisi") {
      await kondisi;
    }

    await page.getByRole("button", { name: "Submit" }).click();
  }

  async validateInputPurchase() {
    const { page, purchaseData, validasi } = this;

    const dataExist = page.getByRole("cell", { name: purchaseData.jenis_id });
    const tabelTanggalBeli: string = formatTanggalTable(purchaseData.tgl_beli);

    if (
      purchaseData.jenis_id === "" ||
      purchaseData.kategori_id === "" ||
      purchaseData.jumlah === "" ||
      purchaseData.tgl_beli === "" ||
      purchaseData.kondisi === ""
    ) {
      await page.waitForTimeout(1500);
      await expect(page.getByText(validasi.validateMessage)).toBeVisible();
    } else {
      await expect(dataExist).toBeVisible();
      await expect(
        page.getByRole("row", { name: tabelTanggalBeli })
      ).toBeVisible();
    }
  }

  async editPurchase(cases: string, expect_jumlah: string) {
    const { page, purchaseField, purchaseData } = this;

    const ttlEdit = page.getByRole("heading", { name: "Edit Kategori Aset" });
    const btnEdit = page
      .getByRole("row", { name: purchaseData.jenis_id })
      .getByRole("button")
      .nth(0);

    const formJenis = page.getByRole("dialog").locator(purchaseField.jenis_id);
    const formKategori = page
      .getByRole("dialog")
      .locator(purchaseField.kategori_id);
    const formJumlah = page.getByRole("dialog").locator(purchaseField.jumlah);
    const formKondisi = page.getByRole("dialog").locator(purchaseField.kondisi);
    const formTanggalPembelian = page
      .getByRole("dialog")
      .locator(purchaseField.tgl_beli);

    await expect(btnEdit).toBeVisible();
    await btnEdit.click();
    await expect(ttlEdit).toBeVisible();

    if (cases === "jumlah") {
      expect(await formJenis.textContent()).toBe(purchaseData.jenis_id);
      expect(await formKategori.textContent()).toBe(purchaseData.kategori_id);
      await expect(formJumlah).toHaveValue(expect_jumlah);
      await formJumlah.fill(purchaseData.jumlah);
      expect(await formKondisi.inputValue()).toBe(purchaseData.kondisi);
      await expect(formTanggalPembelian).toHaveValue(purchaseData.tgl_beli);
    } else if (cases === "kondisi") {
      expect(await formJenis.textContent()).toBe(purchaseData.jenis_id);
      expect(await formKategori.textContent()).toBe(purchaseData.kategori_id);
      await expect(formJumlah).toHaveValue(purchaseData.jumlah);
      await formKondisi.selectOption({ label: purchaseData.kondisi });
      await expect(formTanggalPembelian).toHaveValue(purchaseData.tgl_beli);
    }

    await page
      .getByRole("dialog")
      .getByRole("button", { name: "Submit" })
      .click();
  }

  async validateEditPurchase(cases: string) {
    const { page, purchaseData } = this;

    if (cases === "jumlah") {
      await expect(
        page
          .getByRole("row", { name: purchaseData.jenis_id })
          .getByRole("cell", { name: purchaseData.jumlah })
      ).toBeVisible();
    } else if (cases === "kondisi") {
      await expect(
        page
          .getByRole("row", { name: purchaseData.jenis_id })
          .locator(".badge", { hasText: purchaseData.kondisi })
      ).toBeVisible();
    }
  }

  async searchPurchase() {
    const { page, searchField, searchData } = this;

    const tgl_awal = page.locator(searchField.tanggal_awal);
    const tgl_akhir = page.locator(searchField.tanggal_akhir);
    const btnCari = page.getByRole("button", { name: searchField.btnCari });

    await expect(tgl_awal).toBeVisible();
    await expect(tgl_akhir).toBeVisible();
    await tgl_awal.fill(searchData.tanggal_awal);
    await tgl_akhir.fill(searchData.tanggal_akhir);
    await btnCari.click();

    const countRow = await page.locator(searchField.tabel).count();
    if (countRow === 0) {
      expect(countRow).toBe(0);
    } else if (countRow > 1) {
      expect(countRow).toBeGreaterThan(0);
    }
  }
}
