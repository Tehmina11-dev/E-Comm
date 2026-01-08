/* eslint-disable @next/next/no-img-element */
"use client";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    window.location.replace("/login");
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <div className="rounded-xl bg-slate-800/60 px-6 py-4 text-center text-slate-100">
        <p className="text-sm">Redirecting you to the login page…</p>
        <a
          href="/login"
          className="mt-3 inline-flex items-center justify-center rounded-md bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
        >
          Go to login
        </a>
      </div>
    </div>
  );
}
