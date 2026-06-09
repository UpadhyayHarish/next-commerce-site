export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/80 py-10 text-slate-600 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80 dark:text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              ShopMaxX
            </p>
            <p className="mt-1 text-sm">
              Built with Next.js, Redux Toolkit, React Query, and Tailwind CSS.
            </p>
          </div>
          <p className="text-sm">
            © {new Date().getFullYear()} ShopMaxX. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
