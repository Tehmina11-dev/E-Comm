// Authentication service
import { setAuthSession } from "../lib/utils/auth";
import { ROUTES } from "../lib/constants";

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials {
  name: string;
  email: string;
  password: string;
}

type StoredUser = {
  name: string;
  email: string;
  password: string;
};

const USERS_KEY = "users";
const RESET_KEY_PREFIX = "passwordReset:";

const getStoredUsers = (): StoredUser[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const saveStoredUsers = (users: StoredUser[]) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

const createResetToken = (email: string) => {
  if (typeof window === "undefined") return null;

  const token = Math.random().toString(36).slice(2) + Date.now().toString(36);
  const expiresAt = Date.now() + 15 * 60 * 1000; // 15 minutes

  const payload = { token, expiresAt };
  window.localStorage.setItem(
    `${RESET_KEY_PREFIX}${email.toLowerCase()}`,
    JSON.stringify(payload)
  );

  return token;
};

const verifyResetToken = (email: string, token: string) => {
  if (typeof window === "undefined") return false;

  try {
    const raw = window.localStorage.getItem(
      `${RESET_KEY_PREFIX}${email.toLowerCase()}`
    );
    if (!raw) return false;
    const payload = JSON.parse(raw) as { token: string; expiresAt: number };
    if (payload.token !== token) return false;
    if (Date.now() > payload.expiresAt) return false;
    return true;
  } catch {
    return false;
  }
};

const clearResetToken = (email: string) => {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(`${RESET_KEY_PREFIX}${email.toLowerCase()}`);
};

export const authService = {
  login: async (credentials: LoginCredentials): Promise<{ redirect: string }> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 400));

    const users = getStoredUsers();
    const email = credentials.email.trim().toLowerCase();

    const existingUser = users.find(
      (u) => u.email.trim().toLowerCase() === email && u.password === credentials.password
    );

    // If no matching user, block login
    if (!existingUser) {
      throw new Error("INVALID_CREDENTIALS");
    }

    // Set session based on stored user
    setAuthSession(existingUser.email, existingUser.name);

    const isAdmin = email === "tehminadev@gmail.com";

    return {
      redirect: isAdmin ? ROUTES.ADMIN : ROUTES.HOME,
    };
  },

  signup: async (credentials: SignupCredentials): Promise<{ redirect: string }> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));

    const users = getStoredUsers();
    const email = credentials.email.trim().toLowerCase();

    const alreadyExists = users.some(
      (u) => u.email.trim().toLowerCase() === email
    );

    if (alreadyExists) {
      throw new Error("EMAIL_EXISTS");
    }

    const newUser: StoredUser = {
      name: credentials.name,
      email: credentials.email,
      password: credentials.password,
    };

    const updatedUsers = [...users, newUser];
    saveStoredUsers(updatedUsers);

    // Automatically log in new user
    setAuthSession(credentials.email, credentials.name);

    return {
      redirect: ROUTES.HOME,
    };
  },

  forgotPassword: async (
    email: string
  ): Promise<{ success: boolean; message: string; resetUrl?: string }> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800));

    const users = getStoredUsers();
    const normalized = email.trim().toLowerCase();

    const existingUser = users.find(
      (u) => u.email.trim().toLowerCase() === normalized
    );

    if (!existingUser) {
      // For security we still return success, but no reset link
      return {
        success: true,
        message:
          "If an account with that email exists, a password reset link has been generated.",
      };
    }

    const token = createResetToken(existingUser.email);
    const resetUrl = `${ROUTES.RESET_PASSWORD}?token=${encodeURIComponent(
      token ?? ""
    )}&email=${encodeURIComponent(existingUser.email)}`;

    return {
      success: true,
      message:
        "Password reset link has been generated. Use the link below to reset your password.",
      resetUrl,
    };
  },

  resetPassword: async ({
    email,
    token,
    newPassword,
  }: {
    email: string;
    token: string;
    newPassword: string;
  }): Promise<{ success: boolean; message: string }> => {
    await new Promise((resolve) => setTimeout(resolve, 400));

    const normalized = email.trim().toLowerCase();

    if (!verifyResetToken(normalized, token)) {
      return { success: false, message: "Invalid or expired reset link." };
    }

    const users = getStoredUsers();
    const updated = users.map((u) =>
      u.email.trim().toLowerCase() === normalized
        ? { ...u, password: newPassword }
        : u
    );

    saveStoredUsers(updated);
    clearResetToken(normalized);

    return { success: true, message: "Password has been reset successfully." };
  },
};
