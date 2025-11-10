import axios from "axios";
const base = (import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000") + "/api";
const api = axios.create({ baseURL: base });

api.interceptors.request.use((config) => {
  const access = localStorage.getItem("access");
  if (access) config.headers.Authorization = `Bearer ${access}`;
  return config;
});

export default api;
