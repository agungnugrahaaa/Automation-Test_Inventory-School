export function formatTanggalInput(input: string): string {
  if (input.length !== 8) return "Format tidak valid";

  const dateSearch = input.replace(/(\d{4})(\d{2})(\d{2})/, `$1-$2-$3`);
  return dateSearch;
}

export function formatTanggalTable(input: string): string {
  if (!/^\d{8}$/.test(input)) {
    return `Format tidak valid, gunakan format YYYYMMDD`;
  }

  const year = parseInt(input.substring(0, 4), 10);
  const month = parseInt(input.substring(4, 6), 10);
  const day = parseInt(input.substring(6, 8), 10);

  if (month > 12 || month < 1 || day < 1 || day > 31) {
    return `Tanggal tidak valid`;
  }

  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() + 1 !== month ||
    date.getDate() !== day
  ) {
    return `Tanggal tidak valid`;
  }

  const option: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return date.toLocaleDateString("en-US", option);
}