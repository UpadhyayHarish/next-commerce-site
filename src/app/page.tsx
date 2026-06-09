import ProductCatalog from "@/components/product/ProductCatalog";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <NavBar />
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8">
        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm shadow-slate-200/40 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-slate-950/50">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-indigo-600 dark:text-indigo-400">
                Shop the latest
              </p>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight text-slate-950 dark:text-slate-50 sm:text-5xl">
                Discover curated products for every lifestyle.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
                Search, filter, and browse fast with server-powered lists,
                skeleton loading, and instant cart updates.
              </p>
            </div>
          </div>
        </section>

        <ProductCatalog />
      </main>
      <Footer />
    </div>
  );
}
