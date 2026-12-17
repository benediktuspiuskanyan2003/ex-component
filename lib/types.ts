export type ComponentStatus = "Tersedia" | "Sudah keluar";

export interface ExComponent {
  no: number;
  nama: string;
  exio: string;
  kerusakan: string;
  qty: string;
  dateIn: string;
  woIn: string;
  parafIn: string;
  gambar: string;
  dateOut: string;
  ioOut?: string;
  woOut?: string;
  parafOut?: string;
  status: ComponentStatus;
}
