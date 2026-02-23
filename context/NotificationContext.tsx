"use client";

import { createContext, useContext, useState, ReactNode } from "react";

// tipagem
type NotificationType = "success" | "error" | "info";

interface Notification {
  id: number;
  message: string;
  type: NotificationType;
}

interface NotificationContextType {
  notify: (message: string, type?: NotificationType) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

// provider
export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const notify = (message: string, type: NotificationType = "info") => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, message, type }]);

    // remove a notificação após 3 segundos
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 3000);
  };

  return (
    <NotificationContext value={{ notify }}>
      {children}
      
      
      <div className="fixed bottom-4 right-4 flex flex-col gap-2 z-[100]">
        {notifications.map((n) => (
          <div 
            key={n.id} 
            className={`p-4 rounded shadow-lg text-white animate-bounce ${
              n.type === "success" ? "bg-green-500" : 
              n.type === "error" ? "bg-red-500" : "bg-blue-500"
            }`}
          >
            {n.message}
          </div>
        ))}
      </div>
    </NotificationContext>
  );
}

export function useNotification() {
  const context = useContext(NotificationContext);
  if (!context) throw new Error("useNotification deve ser usado dentro de NotificationProvider");
  return context;
}