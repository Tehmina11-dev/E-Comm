"use client";

interface ErrorMessageProps {
  message: string;
  className?: string;
}

export const ErrorMessage = ({ message, className = "" }: ErrorMessageProps) => {
  if (!message) return null;

  return (
    <p
      className={`rounded-md border border-rose-500/70 bg-rose-500/10 px-3 py-2 text-sm text-rose-100 ${className}`}
    >
      {message}
    </p>
  );
};
