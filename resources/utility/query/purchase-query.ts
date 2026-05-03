import { query } from "../db";

export async function readPurchaseData(is_delete: boolean): Promise<any[]> {
  const resp = await query(
    `SELECT 
          tj.nama_jenis,
          tk.nama_kategori,
          tb.jumlah,
          tb.kondisi,
          tb.tgl_beli,
          tb.is_delete,
          tb.created_by,
          tb.created_at
      FROM tbl_belanja tb 
      JOIN tbl_jenis tj ON tb.jenis_id = tj.id 
      JOIN tbl_kategori tk ON tb.kategori_id = tk.id
      WHERE tb.is_delete = $1 
      ORDER BY tb.id ASC`,
    [is_delete]
  );

  return resp;
}

export async function dltHardPurchase(is_delete: boolean): Promise<any[]> {
  const respPurchase = await readPurchaseData(is_delete);

  if (respPurchase.length >= 5) {
    for (let i = 0; i < respPurchase.length; i++) {
      await query(`DELETE FROM tbl_belanja WHERE is_delete = $1`, [
        respPurchase[i].is_delete,
      ]);
    }
  }

  const respPurchaseNew = await readPurchaseData(is_delete);

  return respPurchaseNew;
}
