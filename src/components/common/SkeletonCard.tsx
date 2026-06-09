export default function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="h-48 rounded-3xl bg-slate-200 dark:bg-slate-800" />
      <div className="mt-5 space-y-3">
        <div className="h-5 w-3/4 rounded-full bg-slate-200 dark:bg-slate-800" />
        <div className="h-4 w-1/2 rounded-full bg-slate-200 dark:bg-slate-800" />
        <div className="flex items-center gap-2">
          <div className="h-8 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />
          <div className="h-8 w-16 rounded-full bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    </div>
  );
}
