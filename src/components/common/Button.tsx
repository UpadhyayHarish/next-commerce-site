"use client";

import clsx from "classnames";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
}

export default function Button({
  className,
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center rounded-2xl px-4 py-3 text-sm font-semibold transition",
        {
          "bg-indigo-600 text-white shadow-lg shadow-indigo-500/10 hover:bg-indigo-500":
            variant === "primary",
          "border border-slate-200 bg-white text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700":
            variant === "secondary",
          "text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white":
            variant === "ghost",
        },
        className,
      )}
      {...props}
    />
  );
}
