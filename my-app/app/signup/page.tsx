"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthCard } from "../../components/auth/AuthCard";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import {
  validateEmail,
  validatePassword,
  validateName,
} from "../../lib/utils/validation";
import { authService } from "../../services/auth";
import { ROUTES } from "../../lib/constants";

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

  const validateForm = (): boolean => {
    const newErrors: {
      name?: string;
      email?: string;
      password?: string;
    } = {};

    const nameError = validateName(name);
    if (nameError) {
      newErrors.name = nameError;
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    const passwordError = validatePassword(password);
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
      const result = await authService.signup({ name, email, password });
      router.push(result.redirect);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard
      title="Create your account"
      description="Sign up to start exploring products and place your first order."
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input
          id="name"
          type="text"
          label="Full name"
          required
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) {
              setErrors((prev) => ({ ...prev, name: undefined }));
            }
          }}
          onBlur={() => {
            const nameError = validateName(name);
            if (nameError) {
              setErrors((prev) => ({
                ...prev,
                name: nameError,
              }));
            }
          }}
          placeholder="Enter your full name"
          error={errors.name}
        />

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
            const passwordError = validatePassword(password);
            if (passwordError) {
              setErrors((prev) => ({
                ...prev,
                password: passwordError,
              }));
            }
          }}
          placeholder="••••••••"
          error={errors.password}
          helperText={
            password && !errors.password
              ? "Password requirements: At least 8 characters, one uppercase, one lowercase, and one number"
              : undefined
          }
        />

        <ErrorMessage message={error} />

        <Button type="submit" disabled={loading} fullWidth>
          {loading ? "Creating account…" : "Sign up"}
        </Button>
      </form>

      <div className="pt-2 text-center text-sm text-slate-300">
        Already have an account?{" "}
        <Link
          href={ROUTES.LOGIN}
          className="font-medium text-emerald-400 hover:text-emerald-300 underline-offset-4 hover:underline"
        >
          Login
        </Link>
      </div>
    </AuthCard>
  );
}
