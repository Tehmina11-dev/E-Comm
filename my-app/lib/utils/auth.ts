// Authentication utility functions
import { ADMIN_EMAIL } from "../constants";

export const isAdminUser = (email: string): boolean => {
  return email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase();
};

export const setAuthSession = (email: string, name?: string) => {
  if (typeof window === "undefined") return;
  
  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("userEmail", email);
  
  if (name) {
    localStorage.setItem("userName", name);
  }
  
  if (isAdminUser(email)) {
    localStorage.setItem("isAdmin", "true");
  } else {
    localStorage.removeItem("isAdmin");
  }
};

export const clearAuthSession = () => {
  if (typeof window === "undefined") return;
  
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("userEmail");
  localStorage.removeItem("userName");
  localStorage.removeItem("isAdmin");
};

export const getAuthSession = () => {
  if (typeof window === "undefined") {
    return { isLoggedIn: false, email: null, name: null, isAdmin: false };
  }
  
  return {
    isLoggedIn: localStorage.getItem("isLoggedIn") === "true",
    email: localStorage.getItem("userEmail"),
    name: localStorage.getItem("userName"),
    isAdmin: localStorage.getItem("isAdmin") === "true",
  };
};
