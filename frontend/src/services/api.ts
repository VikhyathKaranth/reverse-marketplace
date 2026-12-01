import axios from "axios";

const nodeApiBase = import.meta.env.VITE_NODE_API_URL || (import.meta.env.DEV ? "http://localhost:5001/api" : "/api");

export const nodeApi = axios.create({
  baseURL: nodeApiBase,
  headers: {
    "Content-Type": "application/json"
  }
});

const addAuthToken = (config: any) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
};

nodeApi.interceptors.request.use((config) => {
  config.headers["x-user-id"] = localStorage.getItem("userId") || "1";
  return addAuthToken(config);
});
