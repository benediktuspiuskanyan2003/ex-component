"use client";

import { useState } from "react";
import type { ExComponent } from "@/lib/types";

export default function ComponentCard({ item }: { item: ExComponent }) {
  const isAvailable = item.status === "Tersedia";
  const [showFull, setShowFull] = useState(false);

  return (
    <>
      <div className="relative flex overflow-hidden rounded border border-line bg-card">
        <div className="flex h-20 w-16 shrink-0 items-center justify-center border-r-2 border-dashed border-line bg-[#EFEBE0]">
          {item.gambar ? (
            <img
              src={item.gambar}
              alt={item.nama}
              referrerPolicy="no-referrer"
              onClick={() => setShowFull(true)}
              className="h-full w-full cursor-zoom-in object-cover"
            />
          ) : (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              className="text-steel"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
          )}
        </div>

        <div className="min-w-0 flex-1 py-3 pl-4 pr-3.5">
          <div className="flex items-start justify-between gap-2">
            <p className="text-[0.95rem] font-medium leading-[1.3]">
              {item.nama}
            </p>
            <span
              className={`shrink-0 -rotate-3 whitespace-nowrap rounded-[3px] border-[1.5px] px-2 py-[0.2rem] font-display text-[0.62rem] font-semibold uppercase tracking-[0.06em] ${
                isAvailable ? "border-green bg-green-bg text-green" : "border-red bg-red-bg text-red"
              }`}
            >
              {isAvailable ? "Tersedia" : "Keluar"}
            </span>
          </div>

          <div className="mt-[0.4rem] flex flex-wrap gap-x-[0.7rem] gap-y-[0.3rem] font-mono text-[0.74rem] text-steel">
            <span>
              Ex-IO: <b className="font-semibold text-ink">{item.exio}</b>
            </span>
            <span>
              WO: <b className="font-semibold text-ink">{item.woIn}</b>
            </span>
            <span>
              Qty: <b className="font-semibold text-ink">{item.qty}</b>
            </span>
          </div>

          <div className="mt-[0.45rem] text-[0.78rem] text-steel">
            <span className="font-mono font-semibold text-green">
              masuk {item.dateIn}
            </span>
            {" "}&middot; {item.kerusakan}
          </div>

          {item.dateOut && (
          <div className="mt-[0.3rem] border-t border-dashed border-line pt-[0.35rem] text-[0.78rem] text-steel">
            <span className="font-mono font-semibold text-red">
              keluar {item.dateOut}
            </span>
            {item.woOut && (
              <>
                {" "}&middot; WO: <b className="font-mono font-semibold text-ink">{item.woOut}</b>
              </>
            )}
            {item.ioOut && (
              <>
                {" "}&middot; IO: <b className="font-mono font-semibold text-ink">{item.ioOut}</b>
              </>
            )}
          </div>
        )}
        </div>
      </div>

      {showFull && item.gambar && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setShowFull(false)}
        >
          <img
            src={item.gambar}
            alt={item.nama}
            referrerPolicy="no-referrer"
            className="max-h-full max-w-full cursor-zoom-out rounded object-contain"
          />
        </div>
      )}
    </>
  );
}