import { create } from "zustand";
import { persist } from "zustand/middleware";
import { z } from "zod";

type Theme = "light" | "dark";
type ThemeState = { theme: Theme; toggle: () => void };
const PersistedThemeSchema = z.object({ theme: z.enum(["light", "dark"]) });

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: "light",
      toggle: () =>
        set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
    }),
    {
      name: "mediatheque-theme",
      partialize: ({ theme }) => ({ theme }),
      merge: (persisted, current) => {
        const parsed = PersistedThemeSchema.safeParse(persisted);
        return parsed.success
          ? { ...current, theme: parsed.data.theme }
          : current;
      },
    },
  ),
);
