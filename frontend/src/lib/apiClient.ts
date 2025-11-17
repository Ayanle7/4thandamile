import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4001/api",
});

export const handleLogin = async (email: string, password: string) => {
  try {
    const response = await api.post("/token/", { email, password });
    const token = response.data;
    localStorage.setItem("access", token.access);
    localStorage.setItem("refresh", token.refresh);
    return true;
  } catch (error) {
    console.error("Login failed", error);
    return false;
  }
};

export default api;