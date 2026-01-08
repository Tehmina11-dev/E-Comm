"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { Product } from "../data/products";

type Props = {
  title: string;
  description?: string;
  products: Product[];
  pageSize?: number;
};

export default function PaginatedProducts({
  title,
  description,
  products,
  pageSize = 6,
}: Props) {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(products.length / pageSize));

  const visibleProducts = useMemo(() => {
    const start = (page - 1) * pageSize;
    return products.slice(start, start + pageSize);
  }, [page, pageSize, products]);

  const goPrev = () => setPage((p) => Math.max(1, p - 1));
  const goNext = () => setPage((p) => Math.min(totalPages, p + 1));

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-slate-900 text-slate-50">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/home" className="text-xl font-semibold tracking-tight">
            ShopHub
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/home"
              className="rounded-md bg-emerald-500 px-3 py-1.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
            >
              Back to shopping
            </Link>
            <button
              onClick={handleLogout}
              className="rounded-md border border-slate-600 bg-slate-800 px-4 py-1.5 text-sm font-semibold text-slate-50 transition hover:bg-slate-700 hover:text-emerald-200"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
          {description ? (
            <p className="text-slate-700">{description}</p>
          ) : null}
        </div>

        {products.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center text-slate-600">
            No products available yet.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.id}`}
                  className="group relative overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="h-48 w-full overflow-hidden bg-slate-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="space-y-2 p-4">
                    <div className="text-xs font-semibold uppercase text-emerald-600">
                      {product.category}
                    </div>
                    <h2 className="line-clamp-2 text-lg font-semibold text-slate-900">
                      {product.name}
                    </h2>
                    <p className="text-sm text-slate-600 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-lg font-bold text-slate-900">
                        {product.price}
                      </span>
                      <span className="text-sm text-amber-500">
                        ★ {product.rating} · {product.reviews.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="flex items-center justify-between pt-6 text-sm text-slate-700">
              <span>
                Page {page} of {totalPages}
              </span>
              <div className="flex gap-3">
                <button
                  onClick={goPrev}
                  disabled={page === 1}
                  className="rounded-md border border-slate-300 px-3 py-1.5 font-medium text-slate-800 hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Previous
                </button>
                <button
                  onClick={goNext}
                  disabled={page === totalPages}
                  className="rounded-md border border-slate-300 px-3 py-1.5 font-medium text-slate-800 hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

