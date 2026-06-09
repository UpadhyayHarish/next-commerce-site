"use client";

import clsx from "classnames";
import { Search } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchInput({
  value,
  onChange,
  placeholder = "Search products",
}: SearchInputProps) {
  return (
    <label className="flex w-full items-center gap-3 rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-700 shadow-sm transition focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:focus-within:border-indigo-400 dark:focus-within:ring-indigo-500/20">
      <Search className="h-5 w-5 text-slate-500 dark:text-slate-400" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={clsx(
          "w-full bg-transparent text-sm outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500",
          "text-slate-900 dark:text-slate-100",
        )}
      />
    </label>
  );
}
