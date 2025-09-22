"use client";

import { createContext, useContext } from "react";
import { useTheme } from "../lib/hooks/useTheme";
import type { Theme } from "../types/common";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  resolvedTheme: "light" | "dark";
  systemTheme: "light" | "dark";
  toggleTheme: () => void;
  isDark: boolean;
  isLight: boolean;
  isSystem: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/**
 * Provider for theme management (light/dark/system)
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const themeData = useTheme();

  return <ThemeContext.Provider value={themeData}>{children}</ThemeContext.Provider>;
}

/**
 * Hook to access theme context
 */
export function useThemeContext(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useThemeContext must be used within a ThemeProvider");
  }
  return context;
}
