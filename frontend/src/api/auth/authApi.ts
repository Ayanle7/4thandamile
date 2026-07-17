// src/api/auth/authApi.ts
import api from "../apiClient"

export const handleLogin = async (email: string, password: string) => {
  try {
    const response = await api.post("/token/", { email, password })
    localStorage.setItem("access", response.data.access)
    localStorage.setItem("refresh", response.data.refresh)
    return true
  } catch {
    return false
  }
}

export const handleLogout = () => {
  localStorage.removeItem("access")
  localStorage.removeItem("refresh")
}