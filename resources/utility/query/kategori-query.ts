import { query } from "../db";

export async function readisDeleteKategori(is_delete: boolean): Promise<any[]> {
  const resp = await query(
    `SELECT * FROM tbl_kategori WHERE is_delete = $1 ORDER BY id ASC`,
    [is_delete]
  );

  return resp;
}

export async function dltHardKategori(is_delete: boolean): Promise<any[]> {
  const respKategori = await readisDeleteKategori(is_delete);

  if (respKategori.length !== 0) {
    for (let i = 0; i < respKategori.length; i++) {
      await query(`DELETE FROM tbl_kategori WHERE is_delete = $1`, [
        respKategori[i].is_delete,
      ]);
    }
  }

  const respKategoriNew = await readisDeleteKategori(is_delete);

  return respKategoriNew;
}
