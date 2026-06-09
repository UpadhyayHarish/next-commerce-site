"use client";

import Button from "@/components/common/Button";

interface ProductFiltersProps {
  minPrice: number;
  maxPrice: number;
  rating: number;
  setMinPrice: (value: number) => void;
  setMaxPrice: (value: number) => void;
  setRating: (value: number) => void;
  onFilterApply: () => void;
}

export default function ProductFilters({
  minPrice,
  maxPrice,
  rating,
  setMinPrice,
  setMaxPrice,
  setRating,
  onFilterApply,
}: ProductFiltersProps) {
  return (
    <div className="space-y-4 rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-700 dark:text-slate-300">
          Price range
        </h3>
        <div className="mt-3 flex items-center gap-3">
          <input
            type="number"
            min={0}
            value={minPrice}
            onChange={(event) => setMinPrice(Number(event.target.value))}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            placeholder="Minimum"
          />
          <input
            type="number"
            min={0}
            value={maxPrice}
            onChange={(event) => setMaxPrice(Number(event.target.value))}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            placeholder="Maximum"
          />
        </div>
      </div>
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-700 dark:text-slate-300">
          Minimum rating
        </h3>
        <div className="mt-3 grid grid-cols-5 gap-2">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setRating(value)}
              className={`rounded-2xl px-3 py-2 text-sm font-semibold transition ${
                rating === value
                  ? "bg-indigo-600 text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
              }`}
            >
              {value}+
            </button>
          ))}
        </div>
      </div>
      <Button type="button" variant="primary" onClick={onFilterApply}>
        Apply filters
      </Button>
    </div>
  );
}
