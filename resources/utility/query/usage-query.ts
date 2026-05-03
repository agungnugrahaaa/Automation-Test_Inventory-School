import { query } from "../db";

export async function getAllUsage(
  is_delete: boolean,
  usage: boolean
): Promise<any[]> {
  const resp = await query(
    `SELECT 
      p.id,
      p.jenis_id,
      p.kategori_id,
      j.nama_jenis,
      k.nama_kategori,
      p.aset_id,
      p.tgl_pembelian,
      p.kondisi,
      p.pemakaian,
      p.is_delete,
      p."usage"
    FROM tbl_pemakaian p
    JOIN tbl_jenis j ON j.id = p.jenis_id
    JOIN tbl_kategori k ON k.id = p.kategori_id
    WHERE p.is_delete = $1 AND p.usage = $2 ORDER BY p.id ASC`,
    [is_delete, usage]
  );

  return resp;
}
