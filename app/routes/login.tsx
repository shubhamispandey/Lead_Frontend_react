import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { login as apiLogin } from "~/services/authService";
import { AppLogo } from "~/components/AppLogo";
import { Button } from "~/components/Button";
import { FlashMessage } from "~/components/FlashMessage";
import { TextField } from "~/components/TextField";
import { isAuthenticated } from "~/utils/authStorage";
import type { Route } from "./+types/login";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Sign in — LeadManager" },
    { name: "description", content: "Sign in to manage leads" },
  ];
}

export default function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      navigate("/leads", { replace: true });
    }
  }, [navigate]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await apiLogin(username.trim(), password);
      navigate("/leads", { replace: true });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Invalid username or password",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4 py-12">
      <div
        className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-25"
        aria-hidden
      >
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-400 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-brand-600 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="mb-10 text-center">
          <div className="mb-6 flex justify-center">
            <AppLogo to="/login" />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-surface-900 dark:text-white">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-surface-600 dark:text-surface-400">
            Sign in to view and manage your leads.
          </p>
        </div>

        <div className="rounded-2xl border border-surface-200/80 bg-white/90 p-8 shadow-(--shadow-card) backdrop-blur-md dark:border-surface-700/80 dark:bg-surface-900/70 dark:shadow-(--shadow-card-dark)">
          {error ? (
            <div className="mb-6">
              <FlashMessage tone="error" message={error} onDismiss={() => setError(null)} />
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="space-y-5">
            <TextField
              label="Username"
              id="username"
              name="username"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <TextField
              label="Password"
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Button
              type="submit"
              className="w-full !py-3"
              disabled={loading}
            >
              {loading ? "Signing in…" : "Sign in"}
            </Button>
          </form>
        </div>

        <p className="mt-8 text-center text-xs text-surface-500 dark:text-surface-500">
          <Link to="/" className="text-brand-600 hover:underline dark:text-brand-400">
            Back to home
          </Link>
        </p>
      </div>
    </div>
  );
}
