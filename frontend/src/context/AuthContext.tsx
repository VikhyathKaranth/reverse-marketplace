
import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode
} from "react";

import {
  loginUser,
  logoutUser
} from "../services/authService";

interface User {
  id: number;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      // In a later step, fetch the current user
      // from the backend using getCurrentUser().
    }
  }, []);

  const login = async (email: string, password: string) => {
    const response = await loginUser({ email, password });

    setUser({
      id: response.userId,
      name: response.name,
      email: response.email
    });
  };

  const logout = () => {
    logoutUser();
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: user !== null,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
