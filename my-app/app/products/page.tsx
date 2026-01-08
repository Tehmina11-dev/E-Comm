"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { products as baseProducts } from "../data/products";
import { ProductManagementModal } from "../../components/product/ProductManagementModal";
import type { Product } from "../../lib/types";
import { useRequireAuth } from "../../hooks/useAuth";
import { ROUTES } from "../../lib/constants";

export default function ProductsPage() {
  const auth = useRequireAuth(true); // Require admin access
  const [products, setProducts] = useState<Product[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const stored = localStorage.getItem("managedProducts");
    if (stored) {
      setProducts(JSON.parse(stored));
    } else {
      setProducts(baseProducts);
      localStorage.setItem("managedProducts", JSON.stringify(baseProducts));
    }
  }, []);

  const persist = (next: Product[]) => {
    setProducts(next);
    localStorage.setItem("managedProducts", JSON.stringify(next));
  };

  const handleCreate = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    const next = products.filter((p) => p.id !== id);
    persist(next);
  };

  const handleSave = (product: Product) => {
    const exists = products.some((p) => p.id === product.id);
    const next = exists
      ? products.map((p) => (p.id === product.id ? product : p))
      : [...products, product];
    persist(next);
  };

  if (auth.isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100">
        <p className="text-sm">Loading...</p>
      </div>
    );
  }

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
                Product Management
              </p>
              <p className="text-xs text-slate-400">
                Create, edit, and delete products
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <Link
              href={ROUTES.ADMIN}
              className="rounded-md border border-slate-700 px-3 py-1.5 font-medium text-slate-100 hover:bg-slate-800"
            >
              Dashboard
            </Link>
            <Link
              href={ROUTES.HOME}
              className="rounded-md border border-slate-700 px-3 py-1.5 font-medium text-slate-100 hover:bg-slate-800"
            >
              View Storefront
            </Link>
            <button
              onClick={auth.logout}
              className="rounded-md bg-slate-100 px-3 py-1.5 font-semibold text-slate-950 hover:bg-white"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-50">Products</h1>
          <button
            onClick={handleCreate}
            className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
          >
            Add Product
          </button>
        </div>

        {products.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-700 bg-slate-900/60 p-12 text-center text-slate-400">
            No products yet. Click &quot;Add Product&quot; to create one.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/60">
            <table className="w-full text-sm">
              <thead className="bg-slate-900">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-slate-300">
                    Image
                  </th>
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
                  <th className="px-4 py-3 text-right font-medium text-slate-300">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-900/80">
                    <td className="px-4 py-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-12 w-12 rounded-lg object-cover"
                      />
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-50">
                      {product.name}
                    </td>
                    <td className="px-4 py-3 text-slate-300">
                      {product.category}
                    </td>
                    <td className="px-4 py-3 text-slate-50">{product.price}</td>
                    <td className="px-4 py-3 text-amber-400">
                      ★ {product.rating.toFixed(1)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEdit(product)}
                          className="rounded-md border border-slate-700 px-3 py-1 text-xs font-medium text-slate-200 hover:bg-slate-800"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="rounded-md border border-rose-700 px-3 py-1 text-xs font-medium text-rose-300 hover:bg-rose-900/20"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      <ProductManagementModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        initialProduct={editingProduct}
      />
    </div>
  );
}
