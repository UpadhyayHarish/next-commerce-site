"use client";

import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { ChevronLeft, Trash2 } from "lucide-react";
import {
  clearCart,
  removeFromCart,
  updateQuantity,
} from "@/redux/slices/cartSlice";
import type { RootState } from "@/redux/store";
import Button from "@/components/common/Button";

export default function CartPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const subtotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <p className="text-sm uppercase tracking-[0.3em] text-indigo-600">
          Shopping cart
        </p>
        <h1 className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white">
          Your cart is empty
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          Add products from the catalog to continue to checkout.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-3xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
        >
          <ChevronLeft className="mr-2 h-4 w-4" /> Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-indigo-600">
              Cart summary
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">
              Review your selected items
            </h1>
          </div>
          <button
            type="button"
            onClick={() => dispatch(clearCart())}
            className="rounded-3xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 dark:border-slate-700 dark:text-slate-200"
          >
            Clear cart
          </button>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.product.id}
              className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950 sm:flex-row sm:items-center"
            >
              <div className="space-y-2">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
                  {item.product.category}
                </p>
                <h2 className="text-xl font-semibold text-slate-950 dark:text-white">
                  {item.product.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  ${item.product.price} × {item.quantity}
                </p>
              </div>
              <div className="ml-auto flex items-center gap-3">
                <input
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(e) =>
                    dispatch(
                      updateQuantity({
                        id: item.product.id,
                        quantity: Number(e.target.value),
                      }),
                    )
                  }
                  className="w-24 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                />
                <button
                  type="button"
                  onClick={() => dispatch(removeFromCart(item.product.id))}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 text-slate-700 transition hover:border-red-400 hover:text-red-600 dark:border-slate-800 dark:text-slate-300 dark:hover:text-red-400"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
        <aside className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
              Order summary
            </p>
            <p className="text-3xl font-semibold text-slate-950 dark:text-white">
              ${subtotal.toFixed(2)}
            </p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-900 dark:text-slate-300">
            <p className="font-semibold">Shipping included</p>
            <p className="mt-2">
              Fast shipping and secure checkout are ready once you continue.
            </p>
          </div>
          <Link
            href="/checkout"
            className="block rounded-3xl bg-indigo-600 px-5 py-4 text-center text-sm font-semibold text-white transition hover:bg-indigo-500"
          >
            Continue to checkout
          </Link>
        </aside>
      </div>
    </div>
  );
}
