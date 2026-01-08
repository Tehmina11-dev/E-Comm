"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { products as baseProducts, type Product } from "../data/products";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [products, setProducts] = useState<Product[]>(baseProducts);

  useEffect(() => {
    // Simple client-side admin guard using localStorage
    if (typeof window === "undefined") return;

    const isLoggedIn = window.localStorage.getItem("isLoggedIn") === "true";
    const isAdmin = window.localStorage.getItem("isAdmin") === "true";

    if (!isLoggedIn || !isAdmin) {
      router.replace("/login");
      return;
    }

    const managed = window.localStorage.getItem("managedProducts");
    if (managed) {
      try {
        const parsed = JSON.parse(managed) as Product[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProducts(parsed);
        }
      } catch {
        // ignore parse errors and fall back to base products
      }
    }

    setIsCheckingAuth(false);
  }, [router]);

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100">
        <p className="text-sm">Checking admin access…</p>
      </div>
    );
  }

  const totalProducts = products.length;
  const totalCategories = new Set(products.map((p) => p.category)).size;
  const totalInventoryValue = products.reduce((sum, p) => {
    const numeric = parseFloat(p.price.replace("$", ""));
    return sum + (isNaN(numeric) ? 0 : numeric);
  }, 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-sm font-bold text-slate-950">
              AD
            </span>
            <div>
              <p className="text-sm font-semibold tracking-tight">
                Admin Dashboard
              </p>
              <p className="text-xs text-slate-400">
                Manage storefront data and monitor activity
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <Link
              href="/home"
              className="rounded-md border border-slate-700 px-3 py-1.5 font-medium text-slate-100 hover:bg-slate-800"
            >
              View Storefront
            </Link>
            <button
              onClick={() => {
                window.localStorage.removeItem("isLoggedIn");
                window.localStorage.removeItem("isAdmin");
                window.localStorage.removeItem("userEmail");
                router.push("/login");
              }}
              className="rounded-md bg-slate-100 px-3 py-1.5 font-semibold text-slate-950 hover:bg-white"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 space-y-8">
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Total products
            </p>
            <p className="mt-2 text-3xl font-semibold">{totalProducts}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Categories
            </p>
            <p className="mt-2 text-3xl font-semibold">{totalCategories}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Inventory value (approx.)
            </p>
            <p className="mt-2 text-3xl font-semibold">
              ${totalInventoryValue.toFixed(0)}
            </p>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-50">
              Recent products
            </h2>
            <Link
              href="/products"
              className="text-xs font-medium text-emerald-400 hover:text-emerald-300"
            >
              Manage products →
            </Link>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/60">
            <table className="w-full text-sm">
              <thead className="bg-slate-900">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-slate-300">
                    Name
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-slate-300">
                    Category
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-slate-300">
                    Price
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-slate-300">
                    Rating
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {products.slice(0, 6).map((p) => (
                  <tr key={p.id} className="hover:bg-slate-900/80">
                    <td className="px-4 py-3 font-medium text-slate-50">
                      {p.name}
                    </td>
                    <td className="px-4 py-3 text-slate-300">{p.category}</td>
                    <td className="px-4 py-3 text-slate-50">{p.price}</td>
                    <td className="px-4 py-3 text-amber-400">
                      ★ {p.rating.toFixed(1)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

