"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthCard } from "../../components/auth/AuthCard";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { validateEmail } from "../../lib/utils/validation";
import { authService } from "../../services/auth";
import { ROUTES } from "../../lib/constants";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [resetUrl, setResetUrl] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setEmailError("");

    // Validate email
    if (!email.trim()) {
      setEmailError("Email is required");
      return;
    }

    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address");
      return;
    }

    setLoading(true);

    try {
      const result = await authService.forgotPassword(email);
      if (result.success) {
        setSuccess(true);
        setError("");
        setResetUrl(result.resetUrl || "");
      } else {
        setError(result.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard
      title="Reset your password"
      description={
        success
          ? "Password reset link has been sent to your email."
          : "Enter the email you used to sign up and we'll send you reset instructions."
      }
    >
      {success ? (
        <div className="space-y-4">
          <div className="rounded-md border border-emerald-500/70 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-100">
            Password reset link has been generated for {email}.
          </div>
          {resetUrl ? (
            <div className="space-y-2 text-sm text-slate-200">
              <p className="text-slate-300">
                In this demo, emails are not actually sent. Click the button
                below to open your secure reset link:
              </p>
              <Button
                type="button"
                fullWidth
                onClick={() => router.push(resetUrl)}
              >
                Open reset password page
              </Button>
            </div>
          ) : null}
        </div>
      ) : (
        <form className="space-y-4" onSubmit={handleSubmit}>
          <Input
            id="email"
            type="email"
            label="Email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (emailError) setEmailError("");
            }}
            onBlur={() => {
              if (email && !validateEmail(email)) {
                setEmailError("Please enter a valid email address");
              }
            }}
            placeholder="you@example.com"
            error={emailError}
          />

          <ErrorMessage message={error} />

          <Button type="submit" disabled={loading} fullWidth>
            {loading ? "Sending reset link…" : "Send reset link"}
          </Button>
        </form>
      )}

      <div className="flex items-center justify-between text-sm text-slate-300">
        <Link
          href={ROUTES.LOGIN}
          className="font-medium text-emerald-400 hover:text-emerald-300 underline-offset-4 hover:underline"
        >
          Back to login
        </Link>
        <Link
          href={ROUTES.SIGNUP}
          className="hover:text-emerald-300 underline-offset-4 hover:underline"
        >
          Create account
        </Link>
      </div>
    </AuthCard>
  );
}
