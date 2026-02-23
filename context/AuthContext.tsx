"use client";

import { createContext, useContext, useState, ReactNode } from "react";

// 1. Tipagem do Usuário
interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Simulação de login
  const login = async (email: string) => {
    // Simular uma chamada de API
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setUser({ id: "1", name: "Ana Banana", email });
  };

  const logout = () => setUser(null);

  return (
    // React 19: <AuthContext value={...}>
    <AuthContext value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth deve ser usado dentro de AuthProvider");
  return context;
}