import { query } from "../db";

export async function getRole(data: string): Promise<string> {
  const resp = await query(
    `SELECT 
            s.user_id,
            u.role_id,
            r.nama_role
        FROM tbl_role r
        JOIN tbl_user u ON u.id = r.id
        JOIN tbl_staff s ON s.id = u.id
        WHERE s.nip = $1`,
    [data]
  );

  if (resp.length === 1) {
    return resp[0].nama_role;
  } else {
    return "";
  }
}