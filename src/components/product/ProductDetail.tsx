"use client";

import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "@/redux/slices/cartSlice";
import { toggleWishlist } from "@/redux/slices/wishlistSlice";
import { getProductById } from "@/services/productService";
import type { RootState } from "@/redux/store";
import type { Product } from "@/types";

interface ProductDetailProps {
  id: string;
}

export default function ProductDetail({ id }: ProductDetailProps) {
  const dispatch = useDispatch();
  const wishlistItem = useSelector((state: RootState) =>
    state.wishlist.items.some((item) => item.id === id),
  );

  const {
    data: product,
    isLoading,
    isError,
  } = useQuery<Product>({
    queryKey: ["product", id],
    queryFn: () => getProductById(id),
  });

  if (isLoading) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        Loading product details...
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        Product not found.
      </div>
    );
  }

  return (
    <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <Image
          src={product.image}
          alt={product.title}
          width={900}
          height={720}
          unoptimized
          className="w-full rounded-[1.75rem] object-cover"
        />
        <div className="mt-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-sm uppercase tracking-[0.3em] text-indigo-600">
            <span>{product.category}</span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {product.rating} ★
            </span>
          </div>
          <h1 className="text-4xl font-semibold text-slate-950 dark:text-white">
            {product.title}
          </h1>
          <p className="max-w-3xl text-base leading-7 text-slate-600 dark:text-slate-300">
            {product.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-3xl bg-slate-100 px-4 py-2 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      <aside className="space-y-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
            Price
          </p>
          <p className="text-4xl font-semibold text-slate-950 dark:text-white">
            ${product.price}
          </p>
        </div>
        <div className="grid gap-3">
          <button
            type="button"
            onClick={() => dispatch(addToCart(product))}
            className="rounded-3xl bg-indigo-600 px-5 py-4 text-sm font-semibold text-white shadow-lg shadow-indigo-500/10 transition hover:bg-indigo-500"
          >
            Add to cart
          </button>
          <button
            type="button"
            onClick={() => dispatch(toggleWishlist(product))}
            className={`rounded-3xl border px-5 py-4 text-sm font-semibold transition ${
              wishlistItem
                ? "border-pink-500 bg-pink-50 text-pink-700 dark:border-pink-400 dark:bg-pink-500/10"
                : "border-slate-200 bg-white text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            }`}
          >
            {wishlistItem ? "Remove from wishlist" : "Save to wishlist"}
          </button>
        </div>
        <div className="rounded-3xl bg-slate-50 p-5 text-sm dark:bg-slate-900">
          <p className="font-semibold text-slate-900 dark:text-slate-100">
            Fast checkout
          </p>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Secure payment, instant order summary and responsive cart updates
            for a smooth checkout flow.
          </p>
        </div>
      </aside>
    </section>
  );
}
