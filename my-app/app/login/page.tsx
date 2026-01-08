"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AuthCard } from "../../components/auth/AuthCard";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { validateEmail, validateLoginPassword } from "../../lib/utils/validation";
import { authService } from "../../services/auth";
import { ROUTES } from "../../lib/constants";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    const passwordError = validateLoginPassword(password);
    if (passwordError) {
      newErrors.password = passwordError;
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

    try {
      const result = await authService.login({ email, password });
      router.push(result.redirect);
    } catch (err) {
      // If user has not signed up, or password is wrong, block access
      setError("Invalid email or password, or account does not exist.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard
      title="Welcome back"
      description="Login to continue shopping and manage your orders."
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input
          id="email"
          type="email"
          label="Email"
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
          placeholder="you@example.com"
          error={errors.email}
        />

        <Input
          id="password"
          type="password"
          label="Password"
          required
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (errors.password) {
              setErrors((prev) => ({ ...prev, password: undefined }));
            }
          }}
          onBlur={() => {
            const passwordError = validateLoginPassword(password);
            if (passwordError) {
              setErrors((prev) => ({
                ...prev,
                password: passwordError,
              }));
            }
          }}
          placeholder="••••••••"
          error={errors.password}
        />

        <div className="flex items-center justify-between text-sm">
          <Link
            href={ROUTES.SIGNUP}
            className="font-medium text-emerald-400 hover:text-emerald-300 underline-offset-4 hover:underline"
          >
            Create account
          </Link>
          <Link
            href={ROUTES.FORGOT_PASSWORD}
            className="text-slate-300 hover:text-emerald-300 underline-offset-4 hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <ErrorMessage message={error} />

        <Button type="submit" disabled={loading} fullWidth>
          {loading ? "Signing in…" : "Login"}
        </Button>
      </form>

      <p className="pt-2 text-center text-sm text-slate-300">
        Don&apos;t have an account?{" "}
        <Link
          href={ROUTES.SIGNUP}
          className="font-medium text-emerald-400 hover:text-emerald-300 underline-offset-4 hover:underline"
        >
          Sign up
        </Link>
      </p>
    </AuthCard>
  );
}
