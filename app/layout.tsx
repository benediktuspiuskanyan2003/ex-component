import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ex-Component — Sungai Tawang Workshop",
  description: "Cari komponen bekas di gudang workshop",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="font-sans text-ink">{children}</body>
    </html>
  );
}
