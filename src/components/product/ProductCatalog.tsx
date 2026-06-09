"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import type { Product } from "@/types";
import { getProducts } from "@/services/productService";
import SearchInput from "@/components/ui/SearchInput";
import ProductCard from "@/components/product/ProductCard";
import ProductFilters from "@/components/product/ProductFilters";
import type { ProductResponse } from "@/services/productService";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";

const categories = [
  "All",
  "Accessories",
  "Apparel",
  "Audio",
  "Electronics",
  "Fitness",
  "Footwear",
  "Home",
  "Work",
  "Wearables",
];

export default function ProductCatalog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [pendingMinPrice, setPendingMinPrice] = useState(0);
  const [pendingMaxPrice, setPendingMaxPrice] = useState(500);
  const [pendingRating, setPendingRating] = useState(4);
  const [appliedMinPrice, setAppliedMinPrice] = useState(0);
  const [appliedMaxPrice, setAppliedMaxPrice] = useState(500);
  const [appliedRating, setAppliedRating] = useState(4);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const debouncedSearch = useDebouncedValue(search, 350);

  const queryKey = useMemo(
    () => [
      "products",
      {
        search: debouncedSearch,
        category,
        appliedMinPrice,
        appliedMaxPrice,
        appliedRating,
      },
    ],
    [
      debouncedSearch,
      category,
      appliedMinPrice,
      appliedMaxPrice,
      appliedRating,
    ],
  );

  const { data, isFetching, isLoading, fetchNextPage, hasNextPage, refetch } =
    useInfiniteQuery<ProductResponse>({
      queryKey,
      queryFn: (context) => {
        const page =
          typeof context.pageParam === "number" ? context.pageParam : 1;
        return getProducts({
          search: debouncedSearch,
          category,
          page,
          limit: 8,
          minPrice: appliedMinPrice,
          maxPrice: appliedMaxPrice,
          minRating: appliedRating,
        });
      },
      getNextPageParam: (lastPage) => {
        return lastPage.page * lastPage.limit < lastPage.total
          ? lastPage.page + 1
          : undefined;
      },
      initialPageParam: 1,
    });

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting && hasNextPage) {
        fetchNextPage();
      }
    });

    if (sentinelRef.current) {
      observer.observe(sentinelRef.current);
    }

    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage]);

  const products = useMemo(
    () => data?.pages.flatMap((pageItem) => pageItem.items) ?? [],
    [data],
  );
  const totalResults = data?.pages[0]?.total ?? 0;

  return (
    <section className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <aside className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-600">
              Filter
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Refine results by category, search, and price.
            </p>
          </div>
          <button
            type="button"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
            onClick={() => setShowFilters((current) => !current)}
          >
            {showFilters ? "Hide" : "Show"}
          </button>
        </div>

        <div className="space-y-4">
          <SearchInput value={search} onChange={setSearch} />

          <div className="grid gap-2">
            {categories.map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${
                  item === category
                    ? "bg-indigo-600 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {showFilters && (
            <ProductFilters
              minPrice={pendingMinPrice}
              maxPrice={pendingMaxPrice}
              rating={pendingRating}
              setMinPrice={setPendingMinPrice}
              setMaxPrice={setPendingMaxPrice}
              setRating={setPendingRating}
              onFilterApply={() => {
                setAppliedMinPrice(pendingMinPrice);
                setAppliedMaxPrice(pendingMaxPrice);
                setAppliedRating(pendingRating);
              }}
            />
          )}
        </div>
      </aside>

      <div className="space-y-5">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
                Showing items
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950 dark:text-white">
                {category} products
              </h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {totalResults.toLocaleString()} results
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {isLoading &&
            Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-[380px] rounded-3xl bg-slate-200 dark:bg-slate-800"
              />
            ))}
          {!isLoading && products.length === 0 && (
            <div className="col-span-full rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center dark:border-slate-700 dark:bg-slate-950">
              <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                No products match your search.
              </p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Try adjusting your filters or search keywords.
              </p>
            </div>
          )}
          {!isLoading &&
            products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
        </div>

        <div className="flex flex-col items-center gap-3 rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {isFetching
              ? "Loading more products..."
              : "Scroll down to load additional results automatically."}
          </p>
          {hasNextPage && (
            <button
              type="button"
              onClick={() => fetchNextPage()}
              className="rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              Load more
            </button>
          )}
          <div ref={sentinelRef} className="h-3 w-full" />
        </div>
      </div>
    </section>
  );
}
