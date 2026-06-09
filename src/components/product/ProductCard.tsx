"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "@/redux/slices/cartSlice";
import { toggleWishlist } from "@/redux/slices/wishlistSlice";
import type { Product } from "@/types";
import type { RootState } from "@/redux/store";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const dispatch = useDispatch();
  const wishlistItem = useSelector((state: RootState) =>
    state.wishlist.items.some((item) => item.id === product.id),
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-950">
      <Link
        href={`/products/${product.id}`}
        className="relative overflow-hidden"
      >
        <Image
          src={product.image}
          alt={product.title}
          width={640}
          height={540}
          unoptimized
          className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
          priority={false}
        />
      </Link>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
          <span>{product.category}</span>
          <span className="inline-flex items-center gap-1 text-amber-500">
            <Star className="h-4 w-4" />
            {product.rating.toFixed(1)}
          </span>
        </div>
        <Link href={`/products/${product.id}`} className="space-y-3">
          <h2 className="text-xl font-semibold text-slate-950 dark:text-white">
            {product.title}
          </h2>
          <p className="line-clamp-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
            {product.description}
          </p>
        </Link>
        <div className="mt-auto flex items-center justify-between gap-3">
          <span className="text-lg font-semibold text-slate-950 dark:text-slate-100">
            ${product.price}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => dispatch(toggleWishlist(product))}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-900 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:text-indigo-300"
              aria-label="Toggle wishlist"
            >
              <Heart
                className={`h-5 w-5 ${wishlistItem ? "text-pink-500" : "text-slate-400"}`}
              />
            </button>
            <button
              type="button"
              onClick={() => dispatch(addToCart(product))}
              className="inline-flex h-11 items-center justify-center rounded-2xl bg-indigo-600 px-4 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              <ShoppingBag className="mr-2 h-4 w-4" />
              Add
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
