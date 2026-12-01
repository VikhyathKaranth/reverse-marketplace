
export interface User {
  id: number;
  name: string;
  email: string;
  location?: string;
  bio?: string;
  skills?: string[];
  rating?: number;
  completedExchanges?: number;
}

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
