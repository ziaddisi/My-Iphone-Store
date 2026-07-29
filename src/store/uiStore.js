import { create } from "zustand";
import { persist } from "zustand/middleware";

const getInitialTheme = () => {
  if (typeof window === "undefined") return "light";
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const useUiStore = create(
  persist(
    (set, get) => ({
      theme: getInitialTheme(),
      language: "en",
      toggleTheme: () =>
        set({ theme: get().theme === "light" ? "dark" : "light" }),
      setLanguage: (language) => set({ language }),
    }),
    { name: "ziad-phone-ui" }
  )
);

export default useUiStore;
