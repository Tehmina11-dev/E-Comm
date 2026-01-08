"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { products as baseProducts, type Product } from "../data/products";
import ProductManagementModal from "../components/ProductManagementModal";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => {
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

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-slate-900 text-slate-50">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/home" className="text-xl font-semibold tracking-tight">
            ShopHub
          </Link>
          <Link
            href="/home"
            className="rounded-md bg-emerald-500 px-3 py-1.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
          >
            Back to shopping
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Products</h1>
            <p className="text-sm text-slate-600">
              Manage all products. Use the Actions column to edit or delete.
            </p>
          </div>
          <button
            onClick={handleCreate}
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
          >
            Create
          </button>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-slate-900">
                  Name
                </th>
                <th className="px-4 py-3 text-left font-semibold text-slate-900">
                  Category
                </th>
                <th className="px-4 py-3 text-left font-semibold text-slate-900">
                  Price
                </th>
                <th className="px-4 py-3 text-left font-semibold text-slate-900">
                  Rating
                </th>
                <th className="px-4 py-3 text-right font-semibold text-slate-900">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {products.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-6 text-center text-slate-600"
                  >
                    No products available. Click Create to add one.
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium text-slate-900">
                      {product.name}
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      {product.category}
                    </td>
                    <td className="px-4 py-3 text-slate-900">
                      {product.price}
                    </td>
                    <td className="px-4 py-3 text-amber-500">
                      ★ {product.rating}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleEdit(product)}
                          className="rounded-md bg-blue-500 px-3 py-1 text-xs font-medium text-white hover:bg-blue-600"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="rounded-md bg-rose-500 px-3 py-1 text-xs font-medium text-white hover:bg-rose-600"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>

      <ProductManagementModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSave}
        initialProduct={editingProduct}
      />
    </div>
  );
}

