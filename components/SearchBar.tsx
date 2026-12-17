"use client";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="px-[1.1rem] -mt-[0.9rem]">
      <div className="flex items-center gap-[0.5rem] rounded-[10px] border border-line bg-card pl-[0.9rem] pr-[0.15rem] py-[0.15rem] shadow-[0_3px_10px_rgba(0,0,0,0.12)]">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          className="shrink-0 text-steel"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Cari nama komponen, ex-io, atau no WO..."
          autoComplete="off"
          className="w-full bg-transparent px-[0.6rem] py-[0.75rem] text-base outline-none placeholder:text-steel"
        />
      </div>
    </div>
  );
}
