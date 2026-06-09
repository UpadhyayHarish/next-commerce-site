"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "@/redux/slices/authSlice";
import { useMutation } from "@tanstack/react-query";
import { apiClient } from "@/services/api";
import type { RootState } from "@/redux/store";
import Button from "@/components/common/Button";

export default function ProfilePage() {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const mutation = useMutation({
    mutationFn: async () => {
      const response = await apiClient.post("/auth", { email, password });
      return response.data;
    },
    onSuccess(data) {
      dispatch(login(data));
    },
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[0.65fr_0.35fr]">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <p className="text-sm uppercase tracking-[0.3em] text-indigo-600">
            Profile
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">
            Account access
          </h1>
          {user ? (
            <div className="mt-6 space-y-4 rounded-3xl bg-slate-50 p-6 dark:bg-slate-900">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Signed in as
              </p>
              <p className="text-lg font-semibold text-slate-950 dark:text-white">
                {user.name}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {user.email}
              </p>
              <Button
                type="button"
                variant="secondary"
                onClick={() => dispatch(logout())}
              >
                Sign out
              </Button>
            </div>
          ) : (
            <form
              className="mt-6 space-y-4"
              onSubmit={(event) => event.preventDefault()}
            >
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
              <Button
                type="button"
                variant="primary"
                onClick={() => mutation.mutate()}
              >
                Sign in
              </Button>
              {mutation.isError && (
                <p className="text-sm text-red-600">Failed to sign in.</p>
              )}
            </form>
          )}
        </section>
        <aside className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
              Why login?
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
              Save your wishlist, complete checkout faster, and keep your order
              history in one place.
            </p>
          </div>
          <div className="rounded-3xl bg-indigo-600 p-5 text-white">
            <p className="text-sm uppercase tracking-[0.3em] text-indigo-100">
              Experience
            </p>
            <p className="mt-3 text-base leading-7">
              Secure mock authentication for a polished storefront experience.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
