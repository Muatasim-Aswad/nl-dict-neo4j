"use client";

import { Toaster } from "sonner";
import { useThemeContext } from "./ThemeProvider";

/**
 * Provider for toast notifications using Sonner
 */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const { resolvedTheme } = useThemeContext();

  return (
    <>
      {children}
      <Toaster
        theme={resolvedTheme}
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: resolvedTheme === "dark" ? "#1f2937" : "#ffffff",
            color: resolvedTheme === "dark" ? "#f9fafb" : "#111827",
            border: `1px solid ${resolvedTheme === "dark" ? "#374151" : "#e5e7eb"}`,
          },
        }}
        closeButton
        richColors
      />
    </>
  );
}
