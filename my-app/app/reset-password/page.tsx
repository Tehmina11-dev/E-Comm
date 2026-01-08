"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AuthCard } from "../../components/auth/AuthCard";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { validatePassword } from "../../lib/utils/validation";
import { authService } from "../../services/auth";
import { ROUTES } from "../../lib/constants";

export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const email = searchParams.get("email") || "";
  const token = searchParams.get("token") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmError, setConfirmError] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setPasswordError("");
    setConfirmError("");

    if (!email || !token) {
      setError("Invalid or missing reset link parameters.");
      return;
    }

    const pwdError = validatePassword(password);
    if (pwdError) {
      setPasswordError(pwdError);
      return;
    }

    if (password !== confirmPassword) {
      setConfirmError("Passwords do not match");
      return;
    }

    setLoading(true);

    const result = await authService.resetPassword({
      email,
      token,
      newPassword: password,
    });

    if (!result.success) {
      setError(result.message || "Unable to reset password. Please try again.");
    } else {
      setSuccess(true);
      setTimeout(() => {
        router.push(ROUTES.LOGIN);
      }, 2000);
    }

    setLoading(false);
  };

  if (!email || !token) {
    return (
      <AuthCard
        title="Invalid reset link"
        description="Your reset link is missing required information. Please request a new link."
      >
        <div className="space-y-4">
          <ErrorMessage message="Invalid or missing reset link parameters." />
          <Button fullWidth onClick={() => router.push(ROUTES.FORGOT_PASSWORD)}>
            Request new reset link
          </Button>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Create a new password"
      description={
        success
          ? "Your password has been reset successfully. Redirecting to login…"
          : "Choose a new strong password for your account."
      }
    >
      {success ? (
        <div className="space-y-4">
          <div className="rounded-md border border-emerald-500/70 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-100">
            Password updated. You can now log in with your new password.
          </div>
        </div>
      ) : (
        <form className="space-y-4" onSubmit={handleSubmit}>
          <Input
            id="password"
            type="password"
            label="New password"
            required
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (passwordError) setPasswordError("");
            }}
            placeholder="••••••••"
            error={passwordError}
            helperText={
              password && !passwordError
                ? "Password requirements: At least 8 characters, one uppercase, one lowercase, and one number"
                : undefined
            }
          />

          <Input
            id="confirmPassword"
            type="password"
            label="Confirm password"
            required
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              if (confirmError) setConfirmError("");
            }}
            placeholder="••••••••"
            error={confirmError}
          />

          <ErrorMessage message={error} />

          <Button type="submit" disabled={loading} fullWidth>
            {loading ? "Updating password…" : "Reset password"}
          </Button>
        </form>
      )}
    </AuthCard>
  );
}

