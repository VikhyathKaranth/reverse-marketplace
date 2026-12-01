import { nodeApi } from "./api";

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  userId: number;
  name: string;
  email: string;
}

function saveSession(user: AuthResponse) {
  localStorage.setItem("token", user.token);
  localStorage.setItem("userId", String(user.userId));
}

// Register user
export const registerUser = async (data: RegisterData) => {
  const response = await nodeApi.post<AuthResponse>("/auth/register", data);
  saveSession(response.data);
  return response.data;
};

// Login user
export const loginUser = async (data: LoginData) => {
  const response = await nodeApi.post<AuthResponse>("/auth/login", data);
  saveSession(response.data);
  return response.data;
};

// Logout user
export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("userId");
};

// Get current user
export const getCurrentUser = async () => {
  const response = await nodeApi.get("/auth/me");
  return response.data;
};
