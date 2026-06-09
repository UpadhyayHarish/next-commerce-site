"use client";

import { useDispatch, useSelector } from "react-redux";
import { Moon, SunMedium } from "lucide-react";
import { toggleDarkMode } from "@/redux/slices/themeSlice";
import type { RootState } from "@/redux/store";

export default function ThemeToggle() {
  const dispatch = useDispatch();
  const isDark = useSelector((state: RootState) => state.theme.darkMode);

  return (
    <button
      type="button"
      onClick={() => dispatch(toggleDarkMode())}
      className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-900"
      aria-label="Toggle dark mode"
    >
      {isDark ? (
        <SunMedium className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
    </button>
  );
}
