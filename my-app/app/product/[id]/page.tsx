import Link from "next/link";
import { products } from "../../data/products";

type Props = {
  params: { id: string };
};

export default function ProductDetailPage({ params }: Props) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
        <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200 space-y-4">
          <p className="text-lg font-semibold text-slate-900">
            Product not found
          </p>
          <p className="text-sm text-slate-600">
            We couldn&apos;t find the product you were looking for.
          </p>
          <Link
            href="/home"
            className="inline-flex items-center justify-center rounded-md bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
          >
            Back to home
          </Link>
        </div>
      </div>
    );
  }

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

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="space-y-6 rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase text-emerald-600">
              {product.category}
            </p>
            <h1 className="text-3xl font-bold text-slate-900">
              {product.name}
            </h1>
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <span className="text-amber-500 font-semibold">
                ★ {product.rating}
              </span>
              <span>({product.reviews.toLocaleString()} reviews)</span>
            </div>
          </div>

          <p className="text-base leading-relaxed text-slate-700">
            {product.description}
          </p>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Price</p>
              <p className="text-3xl font-bold text-slate-900">
                {product.price}
              </p>
            </div>
            <div className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
              In stock
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button className="flex-1 rounded-md bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-sm hover:bg-emerald-400">
              Add to Cart
            </button>
            <button className="flex-1 rounded-md border border-emerald-500 px-4 py-2.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-50">
              Buy Now
            </button>
          </div>

          <div className="text-sm text-slate-600">
            <p className="font-semibold text-slate-800">Free delivery</p>
            <p className="pt-1">
              Fast, tracked shipping to your doorstep with easy returns within
              30 days.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

