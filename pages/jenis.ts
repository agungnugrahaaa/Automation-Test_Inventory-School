import { expect, Page } from "@playwright/test";
import {
  AddFieldDashboard,
  DataDashboard,
  EditFieldDashboard,
} from "../resources/interfaces/dashboard.interface";
import { Validate } from "../resources/interfaces/global.interface";

export class Jenis {
  private page: Page;
  private addField: AddFieldDashboard;
  private editField: EditFieldDashboard;
  private data: DataDashboard;
  private validasi: Validate;

  constructor(page: Page, data: DataDashboard, validasi: Validate) {
    this.page = page;
    this.addField = {
      titleLocator: "Input Jenis Aset",
      inputLocator: "#nama_jenis",
      buttonAddLocator: "button#jenis-aset",
    };
    this.editField = {
      titleLocator: "Edit Jenis Aset",
      inputLocator: "#nama_jenis",
      buttonEditLocator: "Sapu",
    };
    this.data = data;
    this.validasi = validasi;
  }

  async inputFormJenis(cases: string) {
    const { page, addField, data } = this;

    const btnAdd = page.locator(addField.buttonAddLocator);
    const ttlInput = page.getByRole("heading", { name: addField.titleLocator });
    const formInput = page.locator(addField.inputLocator);
    const btnSubmit = page
      .getByRole("dialog")
      .getByRole("button", { name: /Submit/ });

    await expect(btnAdd).toBeVisible();
    await btnAdd.click();
    await expect(ttlInput).toBeVisible();
    await expect(formInput).toBeVisible();
    if (cases !== "empty") {
      await formInput.fill(data.dataInput);
    }
    await btnSubmit.click();
  }

  async validateInputJenis(cases: string) {
    const { page, data, validasi } = this;

    const existDataRow = page.getByRole("row", { name: data.dataInput });

    if (cases === "normal") {
      const returnRow = await existDataRow.isVisible();
      if (returnRow === false) {
        await page.waitForTimeout(3000);
        await page.evaluate(() => {
          window.scrollTo(0, 500);
        });
      }
      for (let i = 1; i < 6; i++) {
        await page.waitForTimeout(1500);
        if (await existDataRow.isVisible()) {
          await expect(existDataRow).toBeVisible();
          break;
        } else {
          await page
            .getByRole("button")
            .filter({ hasText: `${i + 1}` })
            .click();
        }
      }
    } else if (cases === "empty" || cases === "invalid" || cases === "length") {
      await expect(page.getByText(validasi.validateMessage)).toBeVisible();
      await page
        .getByRole("dialog")
        .getByRole("button", { name: /Cancel/ })
        .click();
    }
  }

  async editFormJenis() {
    const { page, editField, data } = this;

    const btnEdit = page
      .getByRole("row", { name: editField.buttonEditLocator })
      .getByRole("button")
      .nth(0);
    const ttlEdit = page.getByRole("heading", { name: editField.titleLocator });
    const formEdit = page.locator(editField.inputLocator);
    const btnSubmit = page
      .getByRole("dialog")
      .getByRole("button", { name: /Submit/ });

    await expect(btnEdit).toBeVisible();
    await btnEdit.click();
    await expect(ttlEdit).toBeVisible();
    await expect(formEdit).toHaveValue(editField.buttonEditLocator);
    await formEdit.fill(data.dataInput);
    await expect(formEdit).toHaveValue(data.dataInput);
    await btnSubmit.click();
  }

  async validateEditJenis() {
    const { page, editField, data } = this;

    await expect(
      page.getByRole("row", { name: editField.buttonEditLocator })
    ).not.toBeVisible();
    await expect(page.getByRole("row", { name: data.dataInput })).toBeVisible();
  }
}
