import type { InputHTMLAttributes } from "react";

export function TextField({
  label,
  id,
  error,
  className = "",
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
}) {
  return (
    <label className={`flex flex-col gap-1.5 ${className}`} htmlFor={id}>
      <span className="text-sm font-medium text-surface-800 dark:text-surface-200">
        {label}
      </span>
      <input
        id={id}
        className="rounded-lg border border-surface-200 bg-white px-3.5 py-2.5 text-sm text-surface-900 shadow-sm transition-colors placeholder:text-surface-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-50 dark:placeholder:text-surface-500"
        {...props}
      />
      {error ? (
        <span className="text-xs font-medium text-red-600 dark:text-red-400">
          {error}
        </span>
      ) : null}
    </label>
  );
}
