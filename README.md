# Ex-Component Search — Next.js

Web app pencarian komponen bekas (ex-component) untuk mekanik Sungai Tawang Workshop.
Dibangun pakai Next.js (App Router), TypeScript, Tailwind CSS, dan library `papaparse`
untuk membaca data langsung dari Google Sheets.

## Struktur proyek

```
app/
  layout.tsx        -> layout utama halaman
  page.tsx           -> halaman utama (search, filter, daftar komponen)
  globals.css         -> setup Tailwind
components/
  SearchBar.tsx        -> kotak pencarian
  FilterChips.tsx      -> tombol filter (Semua / Tersedia / Sudah keluar)
  ComponentCard.tsx    -> kartu tampilan tiap komponen (gaya label gantung)
lib/
  types.ts             -> definisi tipe data komponen
  sheet.ts              -> logika ambil + parsing data dari Google Sheets (pakai papaparse)
```

## Cara jalanin di komputer kamu (butuh internet, sekali saat install)

1. Install [Node.js](https://nodejs.org) kalau belum ada (versi 18 ke atas)
2. Buka terminal di folder ini, jalankan:
   ```
   npm install
   ```
3. Jalankan mode development:
   ```
   npm run dev
   ```
4. Buka `http://localhost:3000` di browser

## Menyambungkan ke Google Sheets

1. Pastikan Sheet hanya berisi data yang memang boleh dilihat siapa pun. Aplikasi membaca Sheet langsung dari browser, jadi Sheet harus dapat diakses publik sebagai **Viewer**. Jangan masukkan password, token, data pribadi, atau informasi internal ke Sheet publik.
2. Salin `.env.example` menjadi `.env.local` (file ini diabaikan oleh Git).
3. Ambil ID dari URL Sheets, contoh:
   `https://docs.google.com/spreadsheets/d/1AbCdEfGhIjKlMnOp.../edit`
   -> ID-nya adalah `1AbCdEfGhIjKlMnOp...`
4. Isi `.env.local`:
   ```ts
   NEXT_PUBLIC_SHEET_ID=ID_SHEET_KAMU
   NEXT_PUBLIC_SHEET_NAME=Sheet1
   ```
   Ganti `Sheet1` dengan nama tab yang digunakan.
5. Jalankan ulang aplikasi setelah mengubah konfigurasi. Untuk deployment, atur kedua environment variable tersebut di pengaturan platform hosting sebelum build.

`NEXT_PUBLIC_SHEET_ID` bukan kredensial rahasia: nilainya disertakan dalam JavaScript aplikasi. Jangan gunakan konfigurasi ini untuk Sheet yang datanya tidak boleh diakses publik.

Urutan kolom di Sheets harus mengikuti urutan ini (kolom A sampai J):
No, Nama Komponen, Ex-IO, Kerusakan, Qty, Date In, No WO (In), Paraf In, Gambar, Date Out

## Build untuk di-hosting (tanpa server, cukup file statis)

```
npm run build
```

Hasilnya ada di folder `out/` -- ini murni file HTML/CSS/JS statis yang bisa:
- Di-host gratis di GitHub Pages / Vercel / Netlify (kalau ada internet)
- Ditaruh di komputer/laptop kamu dan dibuka mekanik lewat WiFi lokal workshop
  (tinggal jalankan `npx serve out` lalu share alamat IP-nya)

## Tentang desain

Kartu komponen dibuat menyerupai label/tag gantung fisik (ada lubang di kiri, garis putus-putus)
supaya terasa familiar buat mekanik yang biasa lihat label di gudang. Status "Tersedia"/"Keluar"
ditampilkan seperti cap stempel.
