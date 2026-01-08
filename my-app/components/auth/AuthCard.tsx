"use client";

import { ReactNode } from "react";

interface AuthCardProps {
  title: string;
  description?: string;
  children: ReactNode;
}

export const AuthCard = ({ title, description, children }: AuthCardProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 px-4">
      <div className="w-full max-w-md rounded-2xl bg-slate-900/70 border border-slate-700/80 shadow-2xl shadow-black/40 backdrop-blur-lg p-8 space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-semibold text-white tracking-tight">
            {title}
          </h1>
          {description && (
            <p className="text-sm text-slate-300">{description}</p>
          )}
        </div>
        {children}
      </div>
    </div>
  );
};
