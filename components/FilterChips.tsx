"use client";

export type FilterValue = "semua" | "tersedia" | "keluar";

interface FilterChipsProps {
  active: FilterValue;
  onChange: (value: FilterValue) => void;
}

const options: { value: FilterValue; label: string }[] = [
  { value: "semua", label: "Semua" },
  { value: "tersedia", label: "Tersedia" },
  { value: "keluar", label: "Sudah keluar" },
];

export default function FilterChips({ active, onChange }: FilterChipsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto px-4 pb-1 pt-3.5">
      {options.map((opt) => {
        const isActive = active === opt.value;
        return (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={`whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[0.78rem] font-medium transition-colors ${
              isActive
                ? "border-ink bg-ink text-paper"
                : "border-line bg-card text-steel"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
