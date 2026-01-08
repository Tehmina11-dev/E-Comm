/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = (): boolean => {
    const newErrors: { email?: string; password?: string } = {};

    // Email validation
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Password validation
    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setErrors({});

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    // Simulated auth: only the admin email should get admin access
    setTimeout(() => {
      setLoading(false);

      const adminEmail = "tehminadev@gmail.com";
      const emailIdentifier = email.trim().toLowerCase();
      const isAdminUser = emailIdentifier === adminEmail;

      // Set session flags in localStorage
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", email);

      if (isAdminUser) {
        localStorage.setItem("isAdmin", "true");
        router.push("/admin");
      } else {
        localStorage.removeItem("isAdmin");
        router.push("/home");
      }
    }, 400);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 px-4">
      <div className="w-full max-w-md rounded-2xl bg-slate-900/70 border border-slate-700/80 shadow-2xl shadow-black/40 backdrop-blur-lg p-8 space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-semibold text-white tracking-tight">
            Welcome back
          </h1>
          <p className="text-sm text-slate-300">
            Login to continue shopping and manage your orders.
          </p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-slate-200"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) {
                  setErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
              onBlur={() => {
                if (email && !validateEmail(email)) {
                  setErrors((prev) => ({
                    ...prev,
                    email: "Please enter a valid email address",
                  }));
                }
              }}
              className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                errors.email
                  ? "border-rose-500 bg-slate-900/60 focus:ring-rose-500 focus:border-rose-500"
                  : "border-slate-600 bg-slate-900/60 focus:ring-emerald-500 focus:border-emerald-500"
              }`}
              placeholder="you@example.com"
            />
            {errors.email && (
              <p className="text-xs text-rose-400">{errors.email}</p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-slate-200"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) {
                  setErrors((prev) => ({ ...prev, password: undefined }));
                }
              }}
              onBlur={() => {
                if (password && password.length < 6) {
                  setErrors((prev) => ({
                    ...prev,
                    password: "Password must be at least 6 characters",
                  }));
                }
              }}
              className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                errors.password
                  ? "border-rose-500 bg-slate-900/60 focus:ring-rose-500 focus:border-rose-500"
                  : "border-slate-600 bg-slate-900/60 focus:ring-emerald-500 focus:border-emerald-500"
              }`}
              placeholder="••••••••"
            />
            {errors.password && (
              <p className="text-xs text-rose-400">{errors.password}</p>
            )}
          </div>

          <div className="flex items-center justify-between text-sm">
            <Link
              href="/signup"
              className="font-medium text-emerald-400 hover:text-emerald-300 underline-offset-4 hover:underline"
            >
              Create account
            </Link>
            <Link
              href="/forgot-password"
              className="text-slate-300 hover:text-emerald-300 underline-offset-4 hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          {error ? (
            <p className="rounded-md border border-rose-500/70 bg-rose-500/10 px-3 py-2 text-sm text-rose-100">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 inline-flex items-center justify-center rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Signing in…" : "Login"}
          </button>
        </form>

        <p className="pt-2 text-center text-sm text-slate-300">
          Don&apos;t have an account?{" "}
          <Link
            href="/signup"
            className="font-medium text-emerald-400 hover:text-emerald-300 underline-offset-4 hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

