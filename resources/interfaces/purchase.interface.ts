export interface FieldPurchase {
  jenis_id: string;
  kategori_id: string;
  jumlah: string;
  tgl_beli: string;
  kondisi: string;
}

export interface DataPurchase {
  jenis_id: string;
  kategori_id: string;
  jumlah: string;
  tgl_beli: string;
  kondisi: string;
}

export interface FieldSearch {
  tanggal_awal: string;
  tanggal_akhir: string;
  btnCari: string;
  tabel: string;
}

export interface DataSearch {
  tanggal_awal: string;
  tanggal_akhir: string;
}
