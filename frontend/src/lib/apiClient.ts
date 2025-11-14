import axios from "axios";

// Create the Axios instance
const api = axios.create({
  baseURL: "http://localhost:4001/api", // Django backend
});

// Attach access token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Optional: Refresh token if access expired
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Only handle 401 errors once per request
    if (
      error.response &&
      error.response.status === 401 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;
      const refreshToken = localStorage.getItem("refresh");

      if (refreshToken) {
        try {
          const response = await axios.post(
            "http://localhost:4001/api/token/refresh/",
            { refresh: refreshToken }
          );
          localStorage.setItem("access", response.data.access);
          originalRequest.headers.Authorization = `Bearer ${response.data.access}`;
          return api(originalRequest);
        } catch (refreshError) {
          console.error("Refresh token failed", refreshError);
          localStorage.removeItem("access");
          localStorage.removeItem("refresh");
        }
      }
    }

    return Promise.reject(error);
  }
);

// Login function
export const handleLogin = async (email: string, password: string) => {
  try {
    const response = await api.post("/token/", { email, password });
    const token = response.data;
    localStorage.setItem("access", token.access);
    localStorage.setItem("refresh", token.refresh);
    console.log("Login successful");
    return true;
  } catch (error) {
    console.error("Login failed", error);
    return false;
  }
};

// Logout function
export const handleLogout = () => {
  localStorage.removeItem("access");
  localStorage.removeItem("refresh");
  console.log("Logged out");
};

export default api;