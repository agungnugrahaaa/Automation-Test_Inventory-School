import { Page } from "@playwright/test";
import { AsetIDType, PromptType } from "../types/libType";

export async function dialogPrompt(page: Page, message: PromptType) {
  page.on("dialog", async (dialog) => {
    if (dialog.message().includes(message.promptMessage)) {
      await dialog.accept();
    } else {
      throw new Error("Pesan Alert Tidak Sesuai");
    }
  });
}

// export async function cleanPurchaseData(tanggal: string): Promise<boolean> {
//   const formatInput = formatTanggalInput(tanggal);
//   await dltHardPurchase(formatInput);
//   await closePool();

//   return true;
// }

export function generateAsetID(aset: string): string {
  const data: AsetIDType = {
    numbers: "0123456789",
    letters: aset.toUpperCase(),
  };

  let randomLetter: string = "";
  let randomNumber: string = "";

  for (let i = 0; i < 3; i++) {
    randomLetter += data.letters.charAt(
      Math.round(Math.random() * data.letters.length)
    );
  }

  for (let i = 0; i < 3; i++) {
    randomNumber += data.numbers.charAt(
      Math.floor(Math.random() * data.numbers.length)
    );
  }

  return randomLetter + randomNumber;
}

export async function cleanTableUsage(page: Page) {
  const rows = page.locator(".table tbody tr");
  const rowCount = await rows.count();
  if (rowCount > 3) {
    for (let i = 0; i < 2; i++) {
      const btnDelete = rows.first().getByRole("button").nth(2);
      await btnDelete.click();
      await page.waitForTimeout(3000);
    }
  }
}

export async function generateUsage() {
  const kelas: string[] = ["X", "XI", "XII"];
  const jurusan: string[] = [
    "MIPA-1",
    "MIPA-2",
    "MIPA-3",
    "MIPA-4",
    "MIPA-5",
    "MIPA-6",
    "IIS-1",
    "IIS-2",
    "IIS-3",
  ];

  const opsiKelas: number = Math.floor(Math.random() * kelas.length);
  const opsiJurusan: number = Math.floor(Math.random() * jurusan.length);
  const usagePlace: string = kelas[opsiKelas] + " " + jurusan[opsiJurusan];

  return usagePlace;
}

export async function getRealDate(): Promise<string> {
  const now = new Date();
  const dates = now.toLocaleDateString();
  const [month, day, year] = dates.split("/");
  const formatted = `${year}${month.padStart(2, "0")}${day.padStart(2, "0")}`;

  return formatted;
}
