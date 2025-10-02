"use client";
import React, {
  createContext,
  useCallback,
  useContext,
  useState,
  ReactNode,
} from "react";

interface Notice {
  id: number;
  message: string;
  type: "info" | "success" | "error";
}
interface Ctx {
  notify(msg: string, type?: Notice["type"]): void;
}
const NotificationsContext = createContext<Ctx | null>(null);

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Notice[]>([]);
  const notify = useCallback(
    (message: string, type: Notice["type"] = "info") => {
      setItems((prev) => {
        const id = Date.now() + Math.random();
        return [...prev, { id, message, type }];
      });
    },
    [],
  );
  const remove = (id: number) =>
    setItems((prev) => prev.filter((n) => n.id !== id));

  return (
    <NotificationsContext.Provider value={{ notify }}>
      {children}
      <div
        style={{
          position: "fixed",
          top: 12,
          right: 12,
          display: "flex",
          flexDirection: "column",
          gap: 8,
          zIndex: 50,
        }}
      >
        {items.map((n) => (
          <div
            key={n.id}
            role={n.type === "error" ? "alert" : "status"}
            onAnimationEnd={() => setTimeout(() => remove(n.id), 10)}
            style={{
              background:
                n.type === "error"
                  ? "#3a0f14"
                  : n.type === "success"
                    ? "#12351d"
                    : "#1e2832",
              border:
                "1px solid " +
                (n.type === "error"
                  ? "#ff5f5f"
                  : n.type === "success"
                    ? "#3fbf7f"
                    : "#35526d"),
              padding: "10px 14px",
              borderRadius: 6,
              minWidth: 200,
              boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
              fontSize: 14,
              display: "flex",
              alignItems: "center",
              gap: 8,
              animation: "fadeIn .2s ease",
            }}
          >
            <span>{n.message}</span>
            <button
              aria-label="Dismiss"
              onClick={() => remove(n.id)}
              style={{
                marginLeft: "auto",
                background: "transparent",
                border: "none",
                color: "#aaa",
                cursor: "pointer",
              }}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </NotificationsContext.Provider>
  );
}

export function useNotify() {
  const ctx = useContext(NotificationsContext);
  if (!ctx)
    throw new Error("useNotify must be used within NotificationsProvider");
  return ctx.notify;
}
