import Link from "next/link";

export default function SellPage() {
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
      <main className="mx-auto max-w-4xl px-4 py-10 space-y-4">
        <h1 className="text-3xl font-bold text-slate-900">Sell on ShopHub</h1>
        <p className="text-slate-700">
          Explain how sellers can list products, view fees, and manage their
          storefront. Add onboarding steps or CTAs here.
        </p>
      </main>
    </div>
  );
}

