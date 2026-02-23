"use client";

import { useTheme } from "@/context/ThemeContext";

export default function HomePage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <main className="flex flex-col items-center justify-center min-h-screen">
      <h1>O tema atual é: {theme}</h1>
      <button 
        onClick={toggleTheme}
        className="px-4 py-2 mt-4 border rounded"
      >
        Mudar Tema
      </button>
    </main>
  );
}