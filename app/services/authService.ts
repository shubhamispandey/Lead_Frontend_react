import { apiFetch } from "~/services/api";
import { setTokens } from "~/utils/authStorage";

export type TokenResponse = {
  access: string;
  refresh: string;
};

export async function login(username: string, password: string): Promise<void> {
  const data = await apiFetch<TokenResponse>("/api/token/", {
    method: "POST",
    skipAuth: true,
    json: { username, password },
  });
  setTokens(data.access, data.refresh);
}
