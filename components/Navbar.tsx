"use client";

import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";

export function Navbar() {
  const { user, login, logout, isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="p-4 flex justify-between border-b">
      <div>
        <strong>Meu The Best App</strong>
        <span className="ml-4 text-xs">Modo: {theme}</span>
      </div>

      <div className="flex gap-4 items-center">
        <button onClick={toggleTheme} className="text-xs underline">
          Trocar Tema
        </button>

        {isAuthenticated ? (
          <div className="flex gap-2 items-center">
            <span>Olá, {user?.name}</span>
            <button onClick={logout} className="bg-red-500 px-2 py-1 rounded text-white text-sm">
              Sair
            </button>
          </div>
        ) : (
          <button onClick={() => login("dev@exemplo.com")} className="bg-blue-500 px-2 py-1 rounded text-white text-sm">
            Entrar
          </button>
        )}
      </div>
    </nav>
  );
}