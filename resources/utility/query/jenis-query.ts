import { query } from "../db";

export async function readisDeleteJenis(is_delete: boolean): Promise<any[]> {
  const resp = await query(
    `SELECT * FROM tbl_jenis WHERE is_delete = $1 ORDER BY id ASC`,
    [is_delete]
  );

  return resp;
}

export async function dltHardJenis(is_delete: boolean): Promise<any[]> {
  const respJenis = await readisDeleteJenis(is_delete);

  if (respJenis.length !== 0) {
    for (let i = 0; i < respJenis.length; i++) {
      await query(`DELETE FROM tbl_jenis WHERE is_delete = $1`, [
        respJenis[i].is_delete,
      ]);
    }
  }

  const respJenisNew = await readisDeleteJenis(is_delete);

  return respJenisNew;
}
