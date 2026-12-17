"use client";

import { useEffect, useMemo, useState } from "react";
import SearchBar from "@/components/SearchBar";
import FilterChips, { FilterValue } from "@/components/FilterChips";
import ComponentCard from "@/components/ComponentCard";
import { fetchComponents, USE_DUMMY_DATA } from "@/lib/sheet";
import type { ExComponent } from "@/lib/types";

export default function Home() {
  const [data, setData] = useState<ExComponent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterValue>("semua");

  useEffect(() => {
    fetchComponents()
      .then((items) => setData(items))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.filter((item) => {
      const matchesQuery =
        !q ||
        item.nama.toLowerCase().includes(q) ||
        item.exio.toLowerCase().includes(q) ||
        item.woIn.toLowerCase().includes(q);
      const matchesFilter =
        filter === "semua" ||
        (filter === "tersedia" && item.status === "Tersedia") ||
        (filter === "keluar" && item.status === "Sudah keluar");
      return matchesQuery && matchesFilter;
    });
  }, [data, query, filter]);

  return (
    <main className="min-h-screen pb-12">
      <div className="bg-ink px-5 pb-6 pt-[1.1rem] text-paper">
        <h1 className="font-display text-[1.35rem] font-bold uppercase tracking-wide">
          Ex-Component
        </h1>
        <p className="mt-0.5 text-[0.8rem] text-[#B8B4A8]">
          Sungai Tawang Workshop — cari komponen bekas di gudang
        </p>
      </div>

      <SearchBar value={query} onChange={setQuery} />
      <FilterChips active={filter} onChange={setFilter} />

      <div className="px-4 pb-1 pt-3.5 text-[0.78rem] text-steel">
        {loading ? "Memuat data..." : `${filtered.length} komponen ditemukan`}
      </div>

      {USE_DUMMY_DATA && !loading && (
        <div className="mx-4 mb-1 rounded-lg border border-[#E8C866] bg-[#FDF3D8] px-4 py-3.5 text-[0.82rem] leading-relaxed text-[#5C4405]">
          Ini masih data contoh. Atur <code className="rounded bg-black/10 px-1.5 py-0.5 font-mono">NEXT_PUBLIC_SHEET_ID</code>{" "}
          di file <code className="rounded bg-black/10 px-1.5 py-0.5 font-mono">.env.local</code> untuk menampilkan data asli.
        </div>
      )}

      <div className="flex flex-col gap-3.5 px-4 pt-2">
        {loading && (
          <div className="flex flex-col items-center py-10 text-[0.9rem] text-steel">
            <div className="mb-3 h-6 w-6 animate-spin rounded-full border-[2.5px] border-line border-t-yellow-dark" />
            Memuat data...
          </div>
        )}

        {!loading && error && (
          <div className="py-10 text-center text-[0.9rem] text-steel">
            Gagal memuat data. Pastikan Google Sheets sudah di-share
            &quot;Anyone with the link&quot; dan konfigurasi Sheet sudah benar.
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="py-10 text-center text-[0.9rem] text-steel">
            Tidak ada komponen yang cocok. Coba kata kunci lain.
          </div>
        )}

        {!loading &&
          !error &&
          filtered.map((item) => <ComponentCard key={item.no} item={item} />)}
      </div>
    </main>
  );
}
