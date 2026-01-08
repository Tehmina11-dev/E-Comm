"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getAuthSession, clearAuthSession } from "../lib/utils/auth";
import { ROUTES } from "../lib/constants";

export const useAuth = () => {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);
  const [session, setSession] = useState(getAuthSession());

  useEffect(() => {
    setSession(getAuthSession());
    setIsChecking(false);
  }, []);

  const logout = () => {
    clearAuthSession();
    router.push(ROUTES.LOGIN);
  };

  return {
    ...session,
    isChecking,
    logout,
  };
};

export const useRequireAuth = (requireAdmin = false) => {
  const router = useRouter();
  const auth = useAuth();

  useEffect(() => {
    if (!auth.isChecking && !auth.isLoggedIn) {
      router.replace(ROUTES.LOGIN);
      return;
    }

    if (!auth.isChecking && requireAdmin && !auth.isAdmin) {
      router.replace(ROUTES.HOME);
      return;
    }
  }, [auth.isChecking, auth.isLoggedIn, auth.isAdmin, router]);

  return auth;
};
