"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { products as baseProducts, type Product } from "../data/products";

const navItems = [
  { label: "All", href: "/all" },
  { label: "Today’s Deals", href: "/deals" },
  { label: "Customer Service", href: "/customer-service" },
  { label: "Registry", href: "/registry" },
  { label: "Gift Cards", href: "/gift-cards" },
  { label: "Sell", href: "/sell" },
];

const PAGE_SIZE = 6;

export default function HomePage() {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [allProducts, setAllProducts] = useState<Product[]>(baseProducts);

  // Load managed products (including newly created ones) from localStorage
  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem("managedProducts");
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as Product[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setAllProducts(parsed);
        }
      } catch {
        // ignore parse errors and fall back to base products
      }
    }
  }, []);

  const totalPages = Math.max(1, Math.ceil(allProducts.length / PAGE_SIZE));

  const visibleProducts = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return allProducts.slice(start, start + PAGE_SIZE);
  }, [page, allProducts]);

  const goPrev = () => setPage((p) => Math.max(1, p - 1));
  const goNext = () => setPage((p) => Math.min(totalPages, p + 1));

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Top bar */}
      <header className="bg-slate-900 text-slate-50">
        <div className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-3">
          <Link href="/home" className="text-xl font-semibold tracking-tight">
            ShopHub
          </Link>
          <div className="flex-1">
            <div className="flex items-center gap-2 rounded-md bg-white px-3 py-2 text-slate-800 shadow-inner">
              <input
                placeholder="Search products"
                className="w-full bg-transparent text-sm outline-none"
              />
              <button className="rounded-md bg-emerald-500 px-3 py-1 text-sm font-semibold text-slate-950 hover:bg-emerald-400">
                Search
              </button>
            </div>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <Link href="/home" className="hover:text-emerald-200">
              Hello, User
              <br />
              <span className="font-semibold">Account & Lists</span>
            </Link>
            <Link href="/home" className="hover:text-emerald-200">
              Returns
              <br />
              <span className="font-semibold">& Orders</span>
            </Link>
            <Link href="/home" className="relative hover:text-emerald-200">
              <span className="absolute -right-2 -top-2 h-5 w-5 rounded-full bg-emerald-500 text-center text-[11px] font-semibold text-slate-950">
                3
              </span>
              <span className="font-semibold">Cart</span>
            </Link>
            <button
              onClick={handleLogout}
              className="ml-2 rounded-md border border-slate-600 bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-50 transition hover:bg-slate-700 hover:text-emerald-200"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Sub nav */}
        <nav className="bg-slate-800">
          <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2 text-sm">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-1 text-slate-100 hover:bg-slate-700"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-500 text-slate-900">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-10">
          <div className="max-w-xl space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wide">
              Trending now
            </p>
            <h1 className="text-3xl font-bold leading-tight">
              Shop the latest tech and home essentials
            </h1>
            <p className="text-base text-emerald-950/80">
              Discover deals across electronics, home office, and more. Fast
              delivery and easy returns on every order.
            </p>
            <div className="flex gap-3 pt-2 text-sm">
              <Link
                href="#products"
                className="rounded-md bg-slate-900 px-4 py-2 font-semibold text-emerald-100 hover:bg-slate-800"
              >
                Shop deals
              </Link>
              <Link
                href="/home"
                className="rounded-md border border-slate-900 px-4 py-2 font-semibold text-slate-900 hover:bg-slate-900/10"
              >
                Learn more
              </Link>
              <Link
                href="/products"
                className="rounded-md bg-slate-900 px-4 py-2 font-semibold text-emerald-100 hover:bg-slate-800"
              >
                Products
              </Link>
            </div>
          </div>
          <div className="hidden h-40 w-56 rounded-2xl bg-slate-900/10 shadow-lg backdrop-blur lg:block" />
        </div>
      </section>

      {/* Products */}
      <main
        id="products"
        className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-10 sm:grid-cols-2 lg:grid-cols-3"
      >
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
      </main>

      {/* Pagination */}
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 pb-12 text-sm text-slate-700">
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

    </div>
  );
}

