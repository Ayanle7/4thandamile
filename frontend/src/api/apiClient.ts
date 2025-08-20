// src/api/apiClient.ts
import { tokenStorage } from "../utils/tokenStorage";

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4001/api";

export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> | undefined),
  };

  // attach access token if present
  const access = tokenStorage.getAccess();
  if (access) headers.Authorization = `Bearer ${access}`;

  const res = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });

  // auto-refresh on 401 once
  if (res.status === 401 && tokenStorage.getRefresh()) {
    const refreshRes = await fetch(`${API_BASE}/token/refresh/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh: tokenStorage.getRefresh() }),
    });
    if (refreshRes.ok) {
      const { access: newAccess } = await refreshRes.json();
      tokenStorage.set(newAccess, tokenStorage.getRefresh()!);
      return apiFetch<T>(endpoint, options); // retry original call
    } else {
      tokenStorage.clear();
      throw new Error("Unauthorized — please log in again.");
    }
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data && data.detail) || res.statusText || "API Error");
  return data as T;
}