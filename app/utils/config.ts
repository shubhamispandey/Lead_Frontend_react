export function getApiBaseUrl(): string {
  const base = import.meta.env.VITE_API_BASE_URL;
  if (base && base.length > 0) return base.replace(/\/$/, "");
  return "http://127.0.0.1:8000";
}
