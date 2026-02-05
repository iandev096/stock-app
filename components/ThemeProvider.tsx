"use client";

import { useThemeStore } from "@/store/theme-store";
import { useLayoutEffect } from "react";

type ThemeProviderProps = {
  children: React.ReactNode | React.ReactNode[];
};

export default function ThemeProvider({ children }: ThemeProviderProps) {
  const { theme } = useThemeStore();

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return <>{children}</>;
}
