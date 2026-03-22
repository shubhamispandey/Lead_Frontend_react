import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "danger" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-600 text-white hover:bg-brand-500 shadow-sm border border-brand-500/20 dark:bg-brand-500 dark:hover:bg-brand-400",
  secondary:
    "bg-surface-100 text-surface-900 border border-surface-200 hover:bg-surface-200 dark:bg-surface-800 dark:text-surface-50 dark:border-surface-700 dark:hover:bg-surface-700",
  danger:
    "bg-red-600 text-white hover:bg-red-500 border border-red-500/30",
  ghost:
    "text-brand-700 hover:bg-brand-50 dark:text-brand-300 dark:hover:bg-brand-950/50",
};

export function Button({
  variant = "primary",
  className = "",
  disabled,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
