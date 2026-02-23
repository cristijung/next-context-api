"use client";

import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { useNotification } from "@/context/NotificationContext";

export function NavbarDois() {
  const { user, logout, isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { notify } = useNotification(); // Nosso novo contexto

  const handleLogout = () => {
    logout();
    notify("Você saiu da sua conta com segurança!", "info");
  };

  return (
    <nav className="p-4 flex justify-between items-center border-b shadow-sm">
      <div className="font-bold text-xl">NexoPay AI</div>

      <div className="flex gap-6 items-center">
        {/* Botão de Tema */}
        <button 
          onClick={() => {
            toggleTheme();
            notify(`Modo ${theme === 'light' ? 'Escuro' : 'Claro'} ativado!`, "info");
          }}
          className="hover:opacity-70 transition"
        >
          {theme === "light" ? "🌙" : "☀️"}
        </button>

        {/* Status de Autenticação */}
        {isAuthenticated ? (
          <div className="flex gap-4 items-center">
            <span className="text-sm">Olá, <strong>{user?.name}</strong></span>
            <button 
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded text-white text-sm hover:bg-red-600"
            >
              Sair
            </button>
          </div>
        ) : (
          <button 
            onClick={() => notify("Funcionalidade de login em breve!", "info")}
            className="bg-blue-600 px-3 py-1 rounded text-white text-sm"
          >
            Entrar
          </button>
        )}
      </div>
    </nav>
  );
}