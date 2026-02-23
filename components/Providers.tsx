"use client"; 

import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
// import { AuthProvider } from "@/context/AuthContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <ThemeProvider>
        {/* Você pode empilhar outros providers aqui no futuro */}
        {children}
      </ThemeProvider>
    </AuthProvider>
  );
}
