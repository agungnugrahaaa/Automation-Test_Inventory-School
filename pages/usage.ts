import { expect, Page } from "@playwright/test";
import { DataUsage, FieldUsage } from "../resources/interfaces/usage.interface";
import { Validate } from "../resources/interfaces/global.interface";

export class Usage {
  private page: Page;
  private field: FieldUsage;
  private data: DataUsage;
  private validasi: Validate;

  constructor(page: Page, data: DataUsage, validasi: Validate) {
    this.page = page;
    this.field = {
      id_aset: "#aset_id",
      jenis_aset: "#jenis_id",
      kategori_aset: "#kategori_id",
      tanggal_pembelian_aset: "#tgl_pembelian",
      kondisi_aset: "#kondisi",
      pemakaian_aset: "#pemakaian",
    };
    this.data = data;
    this.validasi = validasi;
  }

  async inputUsage(cases?: string) {
    const { page, field, data } = this;

    const btnAdd = page.getByRole("button", { name: "Tambah" });
    const ttlInput = page.getByRole("heading", {
      name: "Input Pemakaian Aset",
    });

    const id_aset = page.selectOption(field.id_aset, { label: data.id_aset });
    const jenis_aset = page.locator(field.jenis_aset);
    const kategori_aset = page.locator(field.kategori_aset);
    const tanggal_beli = page.locator(field.tanggal_pembelian_aset);
    const kondisi_aset = page.locator(field.kondisi_aset);
    const usage_aset = page.locator(field.pemakaian_aset);
    const btnSubmit = page.getByRole("button", { name: "Submit" });

    await expect(btnAdd).toBeVisible();
    await btnAdd.click();
    await expect(ttlInput).toBeVisible();

    if (cases !== "empty id") {
      await id_aset;
    }
    await expect(jenis_aset).toHaveValue(data.jenis_aset);
    await expect(kategori_aset).toHaveValue(data.kategori_aset);
    await expect(tanggal_beli).toHaveValue(data.tanggal_pembelian_aset);
    await expect(kondisi_aset).toHaveValue(data.kondisi_aset);
    data.pemakaian_aset && (await usage_aset.fill(data.pemakaian_aset));
    await expect(btnSubmit).toBeVisible();
    await btnSubmit.click();
  }

  async validasiInput(cases?: string) {
    const { page, field, data, validasi } = this;

    if (cases === "empty id" || cases === "invalid") {
      await page.waitForTimeout(1500);
      await expect(page.getByText(validasi.validateMessage)).toBeVisible();
      await page
        .getByRole("dialog")
        .getByRole("button", { name: "Cancel" })
        .click();
    } else {
      const existDataRow = page.getByRole("row", { name: data.id_aset });

      await expect(existDataRow).toBeVisible();
      await expect(
        existDataRow.getByRole("cell", { name: data.pemakaian_aset })
      ).toBeVisible();
    }
  }

  async editUsage(cases: string) {
    const { page, field, data } = this;

    const btnEdit = page
      .getByRole("row", { name: data.id_aset })
      .getByRole("button")
      .nth(0);
    const ttlEdit = page.getByRole("heading", { name: "Edit Pemakaian Aset" });
    const asetForm = page.locator(field.id_aset);
    const jenisAsetForm = page.locator(field.jenis_aset);
    const kategoriAsetForm = page.locator(field.kategori_aset);
    const tanggalBeliForm = page.locator(field.tanggal_pembelian_aset);
    const kondisiForm = page.selectOption(field.kondisi_aset, {
      label: data.kondisi_aset,
    });
    const pemakaianForm = page.locator(field.pemakaian_aset);
    const btnSubmit = page.getByRole("button", { name: "Submit" });

    await expect(btnEdit).toBeVisible();
    await btnEdit.click();
    await expect(ttlEdit).toBeVisible();
    await expect(asetForm).toHaveValue(data.id_aset);
    await expect(jenisAsetForm).toHaveValue(data.jenis_aset);
    await expect(kategoriAsetForm).toHaveValue(data.kategori_aset);
    await expect(tanggalBeliForm).toHaveValue(data.tanggal_pembelian_aset);
    cases === "kondisi"
      ? await kondisiForm
      : expect(page.locator(field.kondisi_aset)).toHaveValue(data.kondisi_aset);
    cases === "usage"
      ? await pemakaianForm.fill(data.pemakaian_aset)
      : expect(pemakaianForm).toHaveValue(data.pemakaian_aset);
    await expect(btnSubmit).toBeVisible();
    await btnSubmit.click();
  }

  async validasiEdit(cases?: string) {
    const { page, field, data, validasi } = this;

    const existKondisi = page
      .getByRole("row", { name: data.id_aset })
      .getByRole("cell", { name: data.kondisi_aset });
    const existPemakaian = page
      .getByRole("row", { name: data.id_aset })
      .getByRole("cell", { name: data.pemakaian_aset });

    if (field.pemakaian_aset === "" || cases === "invalid") {
      await expect(
        page.getByRole("heading", { name: validasi.validateMessage })
      ).toBeVisible();
      await expect(page.getByRole("button", { name: "OK" })).toBeVisible();
      await page.getByRole("button", { name: "OK" }).click();
      await page
        .getByRole("dialog")
        .getByRole("button", { name: "Cancel" })
        .click();
    } else {
      await expect(existKondisi).toBeVisible();
      await expect(existPemakaian).toBeVisible();
    }
  }
}
