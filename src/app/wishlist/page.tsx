"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import { Heart } from "lucide-react";
import type { RootState } from "@/redux/store";

export default function WishlistPage() {
  const items = useSelector((state: RootState) => state.wishlist.items);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <p className="text-sm uppercase tracking-[0.3em] text-indigo-600">
          Wishlist
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">
          Saved items
        </h1>
      </div>
      {items.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center dark:border-slate-700 dark:bg-slate-950">
          <Heart className="mx-auto h-12 w-12 text-pink-500" />
          <p className="mt-6 text-xl font-semibold text-slate-950 dark:text-white">
            Your wishlist is empty
          </p>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Add products from the catalog to save them for later.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-3xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Browse products
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((product) => (
            <Link
              href={`/products/${product.id}`}
              key={product.id}
              className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="mb-4 h-56 overflow-hidden rounded-[1.5rem] bg-slate-100 dark:bg-slate-900">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="space-y-2">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
                  {product.category}
                </p>
                <h2 className="text-xl font-semibold text-slate-950 dark:text-white">
                  {product.title}
                </h2>
                <p className="text-slate-600 dark:text-slate-400">
                  ${product.price}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
