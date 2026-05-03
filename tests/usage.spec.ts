import { expect } from "@playwright/test";
import { test } from "../resources/helper/auth-each.spec";
import { DataUsage } from "../resources/interfaces/usage.interface";
import { Validate } from "../resources/interfaces/global.interface";
import { isdeleteStok } from "../resources/utility/query/stok-query";
import { Usage } from "../pages/usage";
import {
  dialogPrompt,
  generateUsage,
} from "../resources/utility/app-lib";
import { getAllUsage } from "../resources/utility/query/usage-query";
import { PromptType } from "../resources/types/libType";

test.beforeEach("Navigate to Pemakaian", async ({ page }) => {
  const aset = page.locator(".container ul li:nth-of-type(2)", {
    hasText: "Aset",
  });
  const menuDiv = aset.locator('div[role="menu"]');
  const pemakaian = menuDiv.locator('a[href="/pemakaian"]');

  await aset.click();
  const classList = await menuDiv.getAttribute("class");
  if (classList?.includes("show")) {
    await expect(pemakaian).toHaveText(/Pemakaian/);
    await pemakaian.click();
    await expect(page).toHaveURL(/\/pemakaian$/);
  }
});

test.describe("TC POSITIF", async () => {
  test("Add Valid Input Aset Usage", async ({ page }) => {
    // await cleanTableUsage(page);
    const stokRes = await isdeleteStok(false, false);
    const usageInput = stokRes[1];

    const usagePlace: string = await generateUsage();

    const data: DataUsage = {
      id_aset: usageInput.aset_id,
      jenis_aset: usageInput.jenis_id.toString(),
      kategori_aset: usageInput.kategori_id.toString(),
      tanggal_pembelian_aset: usageInput.tgl_pembelian,
      kondisi_aset: usageInput.kondisi,
      pemakaian_aset: usagePlace,
    };
    const validasi: Validate = {
      validateMessage: "",
    };

    const input = new Usage(page, data, validasi);
    await input.inputUsage();
    await input.validasiInput();
  });

  test("Valid Edit Kondisi Aset Usage", async ({ page }) => {
    const resultData = await getAllUsage(false, true);
    const dataEdit = resultData[0];
    // console.log(dataEdit)

    const data: DataUsage = {
      id_aset: dataEdit.aset_id,
      jenis_aset: dataEdit.jenis_id.toString(),
      kategori_aset: dataEdit.kategori_id.toString(),
      tanggal_pembelian_aset: dataEdit.tgl_pembelian,
      kondisi_aset: "Rusak",
      pemakaian_aset: dataEdit.pemakaian,
    };
    const validasi: Validate = {
      validateMessage: "",
    };
    // console.log(data)

    const edit = new Usage(page, data, validasi);
    await edit.editUsage("kondisi");
    await edit.validasiEdit();
  });

  test("Valid Edit Pemakaian Aset", async ({ page }) => {
    const resultData = await getAllUsage(false, true);
    const dataEdit = resultData[0];

    const usagePlace: string = await generateUsage();

    const data: DataUsage = {
      id_aset: dataEdit.aset_id,
      jenis_aset: dataEdit.jenis_id.toString(),
      kategori_aset: dataEdit.kategori_id.toString(),
      tanggal_pembelian_aset: dataEdit.tgl_pembelian,
      kondisi_aset: dataEdit.kondisi,
      pemakaian_aset: usagePlace,
    };
    const validasi: Validate = {
      validateMessage: "",
    };

    const edit = new Usage(page, data, validasi);
    await edit.editUsage("usage");
    await edit.validasiEdit();
  });

  test("Delete Hard Data", async ({ page }) => {
    const resultData = await getAllUsage(false, true);
    const dataUsage = resultData[0];

    const data: DataUsage = {
      id_aset: dataUsage.aset_id,
      jenis_aset: dataUsage.jenis_id.toString(),
      kategori_aset: dataUsage.kategori_id.toString(),
      tanggal_pembelian_aset: dataUsage.tgl_pembelian,
      kondisi_aset: dataUsage.kondisi,
      pemakaian_aset: dataUsage.pemakaian,
    };
    const promptMessage: PromptType = {
      promptMessage: "Data Success Deleted.",
    };

    const btnDeelete = page
      .getByRole("row", { name: data.id_aset })
      .getByRole("button")
      .nth(2);

    await expect(btnDeelete).toBeVisible();
    await btnDeelete.click();
    await dialogPrompt(page, promptMessage);
    await expect(
      page.getByRole("row", { name: data.id_aset })
    ).not.toBeVisible();
  });
});

test.describe("TC NEGATIF", async() => {
  test("Invalid Input Pemakaian Aset Usage", async({page}) => {
    const stokRes = await isdeleteStok(false, false);
    const usageInput = stokRes[1]

    const data: DataUsage = {
      id_aset: usageInput.aset_id,
      jenis_aset: usageInput.jenis_id.toString(),
      kategori_aset: usageInput.kategori_id.toString(),
      tanggal_pembelian_aset: usageInput.tgl_pembelian,
      kondisi_aset: usageInput.kondisi,
      pemakaian_aset: "%X M&IP(A) - 5@",
    };
    const validasi: Validate = {
      validateMessage: "Pemakaian invalid.",
    };

    const input = new Usage(page, data, validasi)
    await input.inputUsage()
    await input.validasiInput("invalid")
  })

  test("Empty Input ID Aset Usage", async({page}) => {
    const usagePlace = await generateUsage()

    const data: DataUsage = {
      id_aset: "",
      jenis_aset: "",
      kategori_aset: "",
      tanggal_pembelian_aset: "",
      kondisi_aset: "",
      pemakaian_aset: usagePlace,
    };
    const validasi: Validate = {
      validateMessage: "Id aset is required!",
    };

    const input = new Usage(page, data, validasi)
    await input.inputUsage("empty id")
    await input.validasiInput("empty id")
  })

  test("Empty Input Pemakaian Aset Usage", async({page}) => {
    const stokRes = await isdeleteStok(false, false);
    const usageInput = stokRes[1];

    const data: DataUsage = {
      id_aset: usageInput.aset_id,
      jenis_aset: usageInput.jenis_id.toString(),
      kategori_aset: usageInput.kategori_id.toString(),
      tanggal_pembelian_aset: usageInput.tgl_pembelian,
      kondisi_aset: usageInput.kondisi,
      pemakaian_aset: "",
    };
    const validasi: Validate = {
      validateMessage: "Pemakaian aset is required!",
    };

    const input = new Usage(page, data, validasi)
    await input.inputUsage()
    await input.validasiInput("empty id")
  })

  test("Invalid Edit Pemakaian Aset Usage", async({page}) => {
    const resultData = await getAllUsage(false, true);
    const dataUsage = resultData[0];

    const data: DataUsage = {
      id_aset: dataUsage.aset_id,
      jenis_aset: dataUsage.jenis_id.toString(),
      kategori_aset: dataUsage.kategori_id.toString(),
      tanggal_pembelian_aset: dataUsage.tgl_pembelian,
      kondisi_aset: dataUsage.kondisi,
      pemakaian_aset: "%X M&IP(A) - 5@",
    };
    const validasi: Validate = {
      validateMessage: "Input tidak valid",
    };

    const edit = new Usage(page, data, validasi)
    await edit.editUsage("usage")
    await edit.validasiEdit("invalid")
  })

  test("Empty Edit Pemakaian Aset Usage", async({page}) => {
    const resultData = await getAllUsage(false, true);
    const dataUsage = resultData[0];

    const data: DataUsage = {
      id_aset: dataUsage.aset_id,
      jenis_aset: dataUsage.jenis_id.toString(),
      kategori_aset: dataUsage.kategori_id.toString(),
      tanggal_pembelian_aset: dataUsage.tgl_pembelian,
      kondisi_aset: dataUsage.kondisi,
      pemakaian_aset: "",
    };
    const validasi: Validate = {
      validateMessage: "Input tidak valid",
    };

    const edit = new Usage(page, data, validasi)
    await edit.editUsage("usage")
    await edit.validasiEdit("invalid")
  })
})
