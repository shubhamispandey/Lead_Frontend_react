import { useEffect, useState } from "react";
import { Link, Outlet, useNavigate } from "react-router";
import { AppLogo } from "~/components/AppLogo";
import { Button } from "~/components/Button";
import { Spinner } from "~/components/Spinner";
import { clearTokens, isAuthenticated } from "~/utils/authStorage";

export default function LeadsLayout() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login", { replace: true });
      return;
    }
    setReady(true);
  }, [navigate]);

  function logout() {
    clearTokens();
    navigate("/login", { replace: true });
  }

  if (!ready) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <Spinner label="Checking session" />
      </div>
    );
  }

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-10 border-b border-surface-200/80 bg-white/75 backdrop-blur-md dark:border-surface-800/80 dark:bg-surface-950/75">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <AppLogo />
          <nav className="flex flex-wrap items-center gap-2 sm:gap-3">
            <Link
              to="/leads"
              className="rounded-lg px-3 py-2 text-sm font-medium text-surface-600 transition-colors hover:bg-surface-100 hover:text-surface-900 dark:text-surface-400 dark:hover:bg-surface-800 dark:hover:text-white"
            >
              All leads
            </Link>
            <Link
              to="/leads/new"
              className="rounded-lg bg-brand-600 px-3 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-brand-500 dark:bg-brand-500 dark:hover:bg-brand-400"
            >
              Add lead
            </Link>
            <Button variant="ghost" className="!px-3 !py-2" onClick={logout}>
              Sign out
            </Button>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <Outlet />
      </main>
    </div>
  );
}
