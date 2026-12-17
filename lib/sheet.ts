import Papa from "papaparse";
import type { ExComponent, ComponentStatus } from "./types";

export const SHEET_ID = process.env.NEXT_PUBLIC_SHEET_ID?.trim() ?? "";
export const SHEET_NAME =
  process.env.NEXT_PUBLIC_SHEET_NAME?.trim() || "Sheet1";

export const USE_DUMMY_DATA = !SHEET_ID;

export const DUMMY_DATA: ExComponent[] = [
  { no: 1, nama: "Filter Oli Excavator", exio: "EX-IO-0231", kerusakan: "Aus, ganti berkala", qty: "2", dateIn: "05/07/2026", woIn: "WO-1042", parafIn: "EJ", gambar: "", dateOut: "", status: "Tersedia" },
  { no: 2, nama: "Van Belt Traktor", exio: "EX-IO-0198", kerusakan: "Putus", qty: "1", dateIn: "28/06/2026", woIn: "WO-0987", parafIn: "EJ", gambar: "", dateOut: "", status: "Tersedia" },
  { no: 3, nama: "Aki 12V Dump Truck", exio: "EX-IO-0176", kerusakan: "Soak, tidak nyimpan daya", qty: "1", dateIn: "15/06/2026", woIn: "WO-0921", parafIn: "BP", gambar: "", dateOut: "22/07/2026", status: "Sudah keluar" },
  { no: 4, nama: "Selang Hidrolik Excavator", exio: "EX-IO-0245", kerusakan: "Bocor, retak", qty: "3", dateIn: "10/07/2026", woIn: "WO-1088", parafIn: "BP", gambar: "", dateOut: "", status: "Tersedia" },
  { no: 5, nama: "Ban Dalam Traktor", exio: "EX-IO-0203", kerusakan: "Bocor halus", qty: "4", dateIn: "01/07/2026", woIn: "WO-1015", parafIn: "EJ", gambar: "", dateOut: "", status: "Tersedia" },
];

function normalizeStatus(dateOut: string): ComponentStatus {
  return dateOut && dateOut.trim() !== "" ? "Sudah keluar" : "Tersedia";
}

function toDirectImageUrl(url: string): string {
  if (!url) return "";
 
  const trimmed = url.trim().replace(/^['"]|['"]$/g, "");
  if (!trimmed) return "";
 
  // Jika sel berisi hanya file ID, bangun URL langsung.
  if (/^[A-Za-z0-9_-]+$/.test(trimmed)) {
    return `https://drive.google.com/thumbnail?id=${trimmed}&sz=w1000`;
  }
 
  try {
    const parsed = new URL(trimmed);
    const idFromQuery = parsed.searchParams.get("id");
    const idFromPath = parsed.pathname.match(/\/d\/([a-zA-Z0-9_-]+)/)?.[1];
    const fileId = idFromQuery || idFromPath;
 
    if (fileId) {
      return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1000`;
    }
 
    return trimmed;
  } catch {
    const match = trimmed.match(/\/d\/([a-zA-Z0-9_-]+)/) || trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (match) {
      return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1000`;
    }
    return trimmed;
  }
}

// Kolom di Google Sheets (urutan sesuai logbook fisik):
// 0=No, 1=Nama Komponen, 2=Ex-IO, 3=Kerusakan, 4=Qty, 5=Date In,
// 6=No WO (In), 7=Paraf In, 8=Gambar, 9=Date Out, 10=IO (Out),
// 11=No WO (Out), 12=Paraf Out
function rowToComponent(row: string[], index: number): ExComponent | null {
  const nama = (row[1] || "").trim();
  if (!nama) return null;

  const dateOut = (row[9] || "").trim();

  return {
    no: index + 1,
    nama,
    exio: (row[2] || "").trim(),
    kerusakan: (row[3] || "").trim(),
    qty: (row[4] || "").trim(),
    dateIn: (row[5] || "").trim(),
    woIn: (row[6] || "").trim(),
    parafIn: (row[7] || "").trim(),
    gambar: toDirectImageUrl((row[8] || "").trim()),
    dateOut,
    ioOut: (row[10] || "").trim(),
    woOut: (row[11] || "").trim(),
    parafOut: (row[12] || "").trim(),
    status: normalizeStatus(dateOut),
  };
}

export async function fetchComponents(): Promise<ExComponent[]> {
  if (USE_DUMMY_DATA) {
    return DUMMY_DATA;
  }

  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(
    SHEET_NAME
  )}`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Gagal mengambil data dari Google Sheets");
  }
  const csvText = await res.text();

  return new Promise((resolve, reject) => {
    Papa.parse<string[]>(csvText, {
      skipEmptyLines: true,
      complete: (result) => {
        // Baris pertama biasanya header, kita lewati
        const dataRows = result.data.slice(1);
        const parsed = dataRows
          .map((row, idx) => rowToComponent(row, idx))
          .filter((c): c is ExComponent => c !== null);
        resolve(parsed);
      },
      error: (err: Error) => reject(err),
    });
  });
}