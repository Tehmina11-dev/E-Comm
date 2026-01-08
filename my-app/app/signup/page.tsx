/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
  }>({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password: string): string | undefined => {
    if (password.length < 8) {
      return "Password must be at least 8 characters";
    }
    if (!/[A-Z]/.test(password)) {
      return "Password must contain at least one uppercase letter";
    }
    if (!/[a-z]/.test(password)) {
      return "Password must contain at least one lowercase letter";
    }
    if (!/[0-9]/.test(password)) {
      return "Password must contain at least one number";
    }
    return undefined;
  };

  const validateForm = (): boolean => {
    const newErrors: {
      name?: string;
      email?: string;
      password?: string;
    } = {};

    // Name validation
    if (!name.trim()) {
      newErrors.name = "Full name is required";
    } else if (name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    } else if (name.trim().length > 50) {
      newErrors.name = "Name must be less than 50 characters";
    } else if (!/^[a-zA-Z\s]+$/.test(name.trim())) {
      newErrors.name = "Name can only contain letters and spaces";
    }

    // Email validation
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Password validation
    if (!password) {
      newErrors.password = "Password is required";
    } else {
      const passwordError = validatePassword(password);
      if (passwordError) {
        newErrors.password = passwordError;
      }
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
    // Replace with real sign-up call later; for now just simulate success.
    setTimeout(() => {
      setLoading(false);
      // Set session flag in localStorage
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userName", name);
      router.push("/home");
    }, 500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 px-4">
      <div className="w-full max-w-md rounded-2xl bg-slate-900/70 border border-slate-700/80 shadow-2xl shadow-black/40 backdrop-blur-lg p-8 space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-semibold text-white tracking-tight">
            Create your account
          </h1>
          <p className="text-sm text-slate-300">
            Sign up to start exploring products and place your first order.
          </p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label
              htmlFor="name"
              className="block text-sm font-medium text-slate-200"
            >
              Full name
            </label>
            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) {
                  setErrors((prev) => ({ ...prev, name: undefined }));
                }
              }}
              onBlur={() => {
                if (name.trim() && name.trim().length < 2) {
                  setErrors((prev) => ({
                    ...prev,
                    name: "Name must be at least 2 characters",
                  }));
                } else if (
                  name.trim() &&
                  !/^[a-zA-Z\s]+$/.test(name.trim())
                ) {
                  setErrors((prev) => ({
                    ...prev,
                    name: "Name can only contain letters and spaces",
                  }));
                }
              }}
              className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                errors.name
                  ? "border-rose-500 bg-slate-900/60 focus:ring-rose-500 focus:border-rose-500"
                  : "border-slate-600 bg-slate-900/60 focus:ring-emerald-500 focus:border-emerald-500"
              }`}
              placeholder="Enter your full name"
            />
            {errors.name && (
              <p className="text-xs text-rose-400">{errors.name}</p>
            )}
          </div>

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
                if (password) {
                  const passwordError = validatePassword(password);
                  if (passwordError) {
                    setErrors((prev) => ({
                      ...prev,
                      password: passwordError,
                    }));
                  }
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
            {password && !errors.password && (
              <p className="text-xs text-emerald-400">
                Password requirements: At least 8 characters, one uppercase, one
                lowercase, and one number
              </p>
            )}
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
            {loading ? "Creating account…" : "Sign up"}
          </button>
        </form>

        <div className="pt-2 text-center text-sm text-slate-300">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-emerald-400 hover:text-emerald-300 underline-offset-4 hover:underline"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}

