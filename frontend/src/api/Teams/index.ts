// src/api/teams/index.ts
import { apiFetch } from "@/api/apiClient";

export function listTeams(params?: { search?: string; page?: number }) {
  const query = new URLSearchParams(params as any).toString();
  return apiFetch(`/api/teams/${query ? "?" + query : ""}`);
}

export function getTeam(id: string) {
  return apiFetch(`/api/teams/${id}/`);
}