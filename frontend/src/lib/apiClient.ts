import axios from "axios";

// Create a simple Axios instance pointing to your backend
const api = axios.create({
  baseURL: "http://localhost:4001/api", // Django backend
});

export default api;