import { Link } from "react-router";

export function AppLogo({ to = "/leads" }: { to?: string }) {
  return (
    <Link
      to={to}
      className="group flex items-center gap-2.5 rounded-lg outline-none"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-white shadow-md ring-1 ring-white/20">
        LM
      </span>
      <span className="text-lg font-semibold tracking-tight text-surface-900 dark:text-white">
        Lead<span className="text-brand-600 dark:text-brand-400">Manager</span>
      </span>
    </Link>
  );
}
