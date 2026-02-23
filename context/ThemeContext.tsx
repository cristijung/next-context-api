"use client"; // Obrigatório para Context

import { createContext, useContext, useState, ReactNode } from "react";

// 1. Tipagem
type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

// 2. Criação do Contexto
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// 3. O Provider (Provedor)
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    // Sintaxe simplificada do React 19: <Context value={...}>
    <ThemeContext value={{ theme, toggleTheme }}>
      <div className={theme === "dark" ? "bg-black text-white" : "bg-white text-black"}>
        {children}
      </div>
    </ThemeContext>
  );
}

// 4. Hook customizado para facilitar o uso
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme deve ser usado dentro de um ThemeProvider");
  return context;
}