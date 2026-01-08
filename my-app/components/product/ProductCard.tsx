"use client";

import Link from "next/link";
import type { Product } from "../../lib/types";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Link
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
  );
};
