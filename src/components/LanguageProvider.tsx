"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Locale = "en" | "id";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
}

const LANG_STORAGE_KEY = "portfolio-lang";
const LANG_CHANGE_EVENT = "portfolio-lang-change";

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

function subscribeToLanguage(callback: () => void) {
  window.addEventListener(LANG_CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(LANG_CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getLanguageSnapshot(): Locale {
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === "id" || stored === "en") return stored;
  } catch {
    // Ignore storage restrictions
  }
  return document.documentElement.lang === "id" ? "id" : "en";
}

function getServerLanguageSnapshot(): Locale {
  return "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeToLanguage,
    getLanguageSnapshot,
    getServerLanguageSnapshot
  );

  const setLocale = useCallback((next: Locale) => {
    document.documentElement.lang = next;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore storage restrictions
    }
    window.dispatchEvent(new Event(LANG_CHANGE_EVENT));
  }, []);

  const toggleLocale = useCallback(() => {
    const current = getLanguageSnapshot();
    setLocale(current === "en" ? "id" : "en");
  }, [setLocale]);

  return (
    <LanguageContext.Provider value={{ locale, setLocale, toggleLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
