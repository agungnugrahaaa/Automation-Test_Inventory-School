import { expect, Page } from "@playwright/test";
import { DataStok, FieldStok } from "../resources/interfaces/stok.interface";
import { Validate } from "../resources/interfaces/global.interface";
import {
  formatTanggalInput,
  formatTanggalTable,
} from "../resources/utility/fomat_tanggal";

export class Stok {
  private page: Page;
  private field: FieldStok;
  private data: DataStok;
  private idAset: string;
  private validasi: Validate;

  constructor(page: Page, data: DataStok, idAset: string, validasi: Validate) {
    this.page = page;
    this.field = {
      id_aset: "#aset_id",
      jenis_aset: "#jenis_id",
      kategori_aset: "#kategori_id",
      tanggal_beli: "#tgl_pembelian",
      kondisi: "#kondisi",
    };
    this.data = data;
    this.idAset = idAset;
    this.validasi = validasi;
  }

  async inputStok() {
    const { page, field, data, idAset } = this;

    const btnAdd = page.getByRole("button", { name: "Tambah" });
    const ttlInput = page.getByRole("heading", { name: "Input Stok Aset" });
    const btnSubmit = page.getByRole("button", { name: "Submit" });

    const result = formatTanggalInput(data.tanggal_beli);

    const jenis_aset = page.selectOption(field.jenis_aset, {
      label: data.jenis_aset,
    });
    const kategori_aset = page.selectOption(field.kategori_aset, {
      label: data.kategori_aset,
    });
    const id_aset = page.locator(field.id_aset);
    const tanggal_beli = page.locator(field.tanggal_beli);
    const kondisi = page.selectOption(field.kondisi, { label: data.kondisi });

    await btnAdd.click();
    await expect(ttlInput).toBeVisible();
    data.jenis_aset && (await jenis_aset);
    data.kategori_aset && (await kategori_aset);
    idAset && (await id_aset.fill(idAset));
    data.tanggal_beli && (await tanggal_beli.fill(result));
    data.kondisi && (await kondisi);

    await expect(btnSubmit).toBeVisible();
    await btnSubmit.click();
  }

  async validasiInput() {
    const { page, data, idAset, validasi } = this;

    if (
      data.jenis_aset === "" ||
      data.kategori_aset === "" ||
      data.kondisi === "" ||
      data.tanggal_beli === "" ||
      idAset === ""
    ) {
      expect(page.getByText(validasi.validateMessage)).toBeVisible();
      await page.getByRole("button", { name: "Cancel" }).click();
    } else {
      const existDataRow = page.getByRole("row", { name: idAset });
      const convTglbeli = formatTanggalTable(data.tanggal_beli);

      for (let i = 1; i < 6; i++) {
        await page.waitForTimeout(3000);
        if (await existDataRow.isVisible()) {
          await expect(existDataRow).toBeVisible();
          await expect(
            existDataRow.getByRole("cell", { name: convTglbeli })
          ).toBeVisible();
          break;
        } else {
          await page
            .locator("button")
            .filter({ hasText: `${i + 1}` })
            .click();
        }
      }
    }
  }

  async editStok(cases: string) {
    const { page, field, data, idAset } = this;

    const ttlEdit = page.getByRole("heading", { name: "Edit Stok Aset" });
    const btnSubmit = page
      .getByRole("dialog")
      .getByRole("button", { name: "Submit" });
    const fieldIdAset = page.getByRole("dialog").locator(field.id_aset);
    const fieldJenis = page.getByRole("dialog").locator(field.jenis_aset);
    const fieldKategori = page.getByRole("dialog").locator(field.kategori_aset);
    const fieldPembelian = page.getByRole("dialog").locator(field.tanggal_beli);
    const fieldKondisi = page.getByRole("dialog").locator(field.kondisi);

    const asetValue = await fieldIdAset.inputValue();

    await expect(ttlEdit).toBeVisible();
    await expect(fieldIdAset).toHaveValue(
      cases === "aset id" ? asetValue : idAset
    );
    if (cases === "aset id") {
      await fieldIdAset.fill(idAset);
    }
    expect(await fieldJenis.textContent()).toBe(data.jenis_aset);
    expect(await fieldKategori.textContent()).toBe(data.kategori_aset);
    await expect(fieldPembelian).toHaveValue(data.tanggal_beli);
    if (cases === "aset id") {
      expect(await fieldKondisi.inputValue()).toBe(data.kondisi);
    } else {
      await fieldKondisi.selectOption({ label: data.kondisi });
    }

    await expect(btnSubmit).toBeVisible();
    await btnSubmit.click();
  }

  async validasiEdit() {
    const { page, data, idAset } = this;

    const existDataRow = page.getByRole("row", { name: idAset });

    await expect(existDataRow).toBeVisible();
    await expect(
      existDataRow.getByRole("cell", { name: data.kondisi })
    ).toBeVisible();
  }
}
