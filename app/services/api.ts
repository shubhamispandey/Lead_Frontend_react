import {
  clearTokens,
  getAccessToken,
  getRefreshToken,
  setAccessToken,
} from "~/utils/authStorage";
import { getApiBaseUrl } from "~/utils/config";

export class ApiError extends Error {
  status: number;
  body: unknown;

  constructor(message: string, status: number, body: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }
}

function redirectToLogin(): void {
  if (typeof window === "undefined") return;
  window.location.assign("/login");
}

type RefreshListener = (isRefreshing: boolean) => void;
const refreshListeners = new Set<RefreshListener>();

export function onTokenRefreshState(listener: RefreshListener): () => void {
  refreshListeners.add(listener);
  return () => refreshListeners.delete(listener);
}

function notifyRefreshState(isRefreshing: boolean): void {
  for (const cb of refreshListeners) {
    try {
      cb(isRefreshing);
    } catch {}
  }
}

type TokenRefreshResponse = { access: string };

let refreshPromise: Promise<boolean> | null = null;

async function refreshAccessToken(): Promise<boolean> {
  if (refreshPromise) return refreshPromise;

  refreshPromise = (async () => {
    const refresh = getRefreshToken();
    if (!refresh) return false;

    const base = getApiBaseUrl();
    const url = `${base}/api/token/refresh/`;

    notifyRefreshState(true);
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh }),
      });

      const text = await res.text();
      let data: unknown = null;
      if (text) {
        try {
          data = JSON.parse(text) as unknown;
        } catch {
          data = text;
        }
      }

      if (!res.ok) return false;

      const parsed = data as TokenRefreshResponse;
      if (typeof parsed?.access !== "string") return false;

      setAccessToken(parsed.access);
      return true;
    } catch {
      return false;
    } finally {
      notifyRefreshState(false);
    }
  })().finally(() => {
    refreshPromise = null;
  });

  return refreshPromise;
}

type FetchOptions = RequestInit & {
  skipAuth?: boolean;
  json?: unknown;
};

function parseErrorMessage(data: unknown, fallback: string): string {
  if (
    typeof data === "object" &&
    data !== null &&
    "detail" in data &&
    typeof (data as { detail: unknown }).detail === "string"
  ) {
    return (data as { detail: string }).detail;
  }
  return fallback;
}

async function parseBody(res: Response): Promise<unknown> {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}

export async function apiFetch<T = unknown>(
  path: string,
  options: FetchOptions = {},
  alreadyRetried = false,
): Promise<T> {
  const { skipAuth, json, headers: initHeaders, ...rest } = options;
  const base = getApiBaseUrl();
  const url = path.startsWith("http") ? path : `${base}${path}`;

  const headers = new Headers(initHeaders);
  if (!skipAuth) {
    const token = getAccessToken();
    if (token) headers.set("Authorization", `Bearer ${token}`);
  }
  if (json !== undefined) {
    headers.set("Content-Type", "application/json");
    rest.body = JSON.stringify(json);
  }

  const res = await fetch(url, { ...rest, headers });

  if (res.status === 401 && !skipAuth) {
    if (alreadyRetried) {
      clearTokens();
      redirectToLogin();
      throw new ApiError("Session expired. Please sign in again.", 401, null);
    }

    const refreshed = await refreshAccessToken();
    if (!refreshed) {
      clearTokens();
      redirectToLogin();
      throw new ApiError("Session expired. Please sign in again.", 401, null);
    }

    return apiFetch<T>(path, options, true);
  }

  const data = await parseBody(res);

  if (!res.ok) {
    const msg = parseErrorMessage(data, res.statusText || "Request failed");
    throw new ApiError(msg, res.status, data);
  }

  return data as T;
}
