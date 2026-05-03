import { query } from "../db";

export async function isdeleteStok(is_delete: boolean, usage: boolean): Promise<any[]> {
  const resp = await query(
    `SELECT 
        tj.nama_jenis,
        tk.nama_kategori,
        ts.*
      FROM tbl_stok ts
      JOIN tbl_jenis tj ON tj.id = ts.jenis_id
      JOIN tbl_kategori tk ON tk.id = ts.kategori_id
      WHERE ts.is_delete = $1 and ts.usage = $2
      ORDER BY id ASC`,
    [is_delete, usage]
  );

  return resp;
}

export async function getCountAllStok(
  is_delete: boolean,
  usage: boolean
): Promise<number> {
  const resp = await query(
    `SELECT COUNT(*) FROM tbl_stok WHERE is_delete = $1 AND usage = $2`,
    [is_delete, usage]
  );
  const countStr = resp[0].count;
  const countStok = parseInt(countStr);

  return countStok;
}

export async function dltHardStok(is_delete: boolean, usage: boolean): Promise<any[]> {
  const respStok = await isdeleteStok(is_delete, usage);

  if (respStok.length !== 0) {
    for (let i = 0; i < respStok.length; i++) {
      await query(`DELETE FROM tbl_stok WHERE aset_id = $1`, [
        respStok[i].aset_id,
      ]);
    }
  }

  const respStokNew = await isdeleteStok(is_delete, usage);

  return respStokNew;
}
