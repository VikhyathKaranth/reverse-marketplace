import axios from "axios";

// Spring Boot API
export const springApi = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json"
  }
});

// Node.js / Express API
export const nodeApi = axios.create({
  baseURL: import.meta.env.VITE_NODE_API_URL || "http://localhost:5001/api",
  headers: {
    "Content-Type": "application/json"
  }
});

// Attach JWT token to requests
const addAuthToken = (config: any) => {

  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
};

springApi.interceptors.request.use(addAuthToken);
nodeApi.interceptors.request.use((config) => {
  config.headers["x-user-id"] = localStorage.getItem("userId") || "1";
  return addAuthToken(config);
});
