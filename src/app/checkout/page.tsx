"use client";

import { useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "@/redux/store";
import Button from "@/components/common/Button";

export default function CheckoutPage() {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const subtotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Credit Card");
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <p className="text-sm uppercase tracking-[0.3em] text-indigo-600">
          Checkout
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">
          Complete your order
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          Fast, secure checkout with order preview and responsive validation.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[0.7fr_0.3fr]">
        <form className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Email address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
              placeholder="you@example.com"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Shipping address
            </label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
              placeholder="123 Main Street, City, Country"
              rows={4}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Payment method
            </label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            >
              <option>Credit Card</option>
              <option>PayPal</option>
              <option>Apple Pay</option>
            </select>
          </div>
          <Button
            type="button"
            variant="primary"
            onClick={() => setConfirmed(true)}
          >
            Place order
          </Button>
          {confirmed && (
            <p className="rounded-3xl bg-emerald-100 px-4 py-3 text-sm text-emerald-900 dark:bg-emerald-500/10 dark:text-emerald-100">
              Order confirmed! We'll email your receipt shortly.
            </p>
          )}
        </form>
        <aside className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
              Order summary
            </p>
            <p className="text-2xl font-semibold text-slate-950 dark:text-white">
              ${subtotal.toFixed(2)}
            </p>
          </div>
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.product.id}
                className="flex items-center justify-between gap-4 rounded-3xl bg-slate-50 p-4 dark:bg-slate-900"
              >
                <div>
                  <p className="font-semibold text-slate-950 dark:text-white">
                    {item.product.title}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {item.quantity} × ${item.product.price}
                  </p>
                </div>
                <p className="font-semibold text-slate-900 dark:text-slate-100">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
