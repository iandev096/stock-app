import { create } from "zustand";
import { persist } from "zustand/middleware";

type Theme = "light" | "dark";

interface ThemeStore {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  initializeTheme: () => void;
}

// Get system preference (client-side only)
const getSystemTheme = (): Theme => {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: "dark", // Default for SSR
      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === "light" ? "dark" : "light",
        })),
      initializeTheme: () => {
        // Only run on client side
        if (typeof window === "undefined") return;

        // Check if there's a stored preference
        const stored = localStorage.getItem("theme-storage");
        if (!stored) {
          // No stored preference, use system preference
          set({ theme: getSystemTheme() });
          return;
        }

        // Validate stored data - persist middleware handles valid data automatically
        try {
          const parsed = JSON.parse(stored);
          const storedTheme = parsed.state?.theme;
          // If stored theme is invalid, use system preference
          // Otherwise, persist middleware has already loaded the valid theme
          if (storedTheme !== "dark" && storedTheme !== "light") {
            set({ theme: getSystemTheme() });
          }
        } catch {
          // Invalid JSON, use system preference
          set({ theme: getSystemTheme() });
        }
      },
    }),
    {
      name: "theme-storage",
    }
  )
);
