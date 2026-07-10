import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

// Automatically attach JWT token (if present) to every request
API.interceptors.request.use((config) => {
  try {
    const saved = localStorage.getItem("user");
    const parsed = saved ? JSON.parse(saved) : null;
    const token = parsed?.token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch {
    // ignore parse errors
  }
  return config;
});

// Auto logout when token is expired or invalid (401 response)
API.interceptors.response.use(
  (response) => response, // success — return as is
  (error) => {
    if (error.response?.status === 401) {
      // Clear user data from localStorage
      localStorage.removeItem("user");
      // Redirect to login page
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default API;