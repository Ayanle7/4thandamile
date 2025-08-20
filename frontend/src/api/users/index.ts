// src/api/users/index.ts
import { apiFetch } from "../apiClient";
import { tokenStorage } from "../../utils/tokenStorage";

export type RegisterPayload = {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
};

export function registerUser(payload: RegisterPayload) {
  return apiFetch("/api/users/register/", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function loginUser(payload: { email: string; password: string }) {
  const tokens = await apiFetch<{ access: string; refresh: string }>(
    "/api/token/",
    {
      method: "POST",
      body: JSON.stringify(payload),
    }
  );
  tokenStorage.set(tokens.access, tokens.refresh);
  return tokens;
}