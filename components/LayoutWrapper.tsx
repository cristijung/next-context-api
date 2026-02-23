"use client";

import React from "react";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { NotificationProvider } from "@/context/NotificationContext";


// 1. Definimos um tipo para os componentes de Provider para facilitar
type ProviderComponent = React.FC<{ children: React.ReactNode }>;

const composeProviders = (...providers: ProviderComponent[]) => {
  // Damos um nome à função (NestedProviders) para resolver o erro de "display name"
  const Combined = ({ children }: { children: React.ReactNode }) => (
    <>
      {providers.reduceRight(
        (acc, Provider) => <Provider>{acc}</Provider>,
        children
      )}
    </>
  );

  // Opcional: Definir explicitamente o display name para o ESLint ficar 100% feliz
  Combined.displayName = "CombinedProviders";

  return Combined;
};

// --- COMBINAÇÃO DOS PROVIDERS ---
const CombinedProviders = composeProviders(
  AuthProvider,
  ThemeProvider,
  NotificationProvider
);

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  return <CombinedProviders>{children}</CombinedProviders>;
}