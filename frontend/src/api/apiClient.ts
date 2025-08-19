// src/api/apiClient.ts
import { tokenStorage } from "@/utils/tokenStorage";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000/api";
const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4001";



export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  // attach access token if present
  const access = tokenStorage.access;
  if (access) headers["Authorization"] = `Bearer ${access}`;

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  // auto-refresh on 401
  if (response.status === 401 && tokenStorage.refresh) {
    const refreshResp = await fetch(`${API_BASE}/api/token/refresh/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh: tokenStorage.refresh }),
    });

    if (refreshResp.ok) {
      const { access } = await refreshResp.json();
      tokenStorage.set(access, tokenStorage.refresh!);
      return apiFetch(endpoint, options); // retry
    } else {
      tokenStorage.clear();
      throw new Error("Unauthorized — please log in again.");
    }
  }

  const data = await response.json();
  if (!response.ok) throw new Error(data.detail || "API Error");
  return data;
}