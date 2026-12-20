"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Locale, translations } from "@/lib/i18n";

interface LanguageContextValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (key: string) => string;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  dir: "ltr",
  setLocale: () => {},
  toggleLocale: () => {},
  t: (key: string) => translations.en[key] || key,
  darkMode: false,
  toggleDarkMode: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("viewearn_locale") as Locale | null;
      if (saved === "en" || saved === "ur") {
        setLocaleState(saved);
      } else if (navigator.language?.toLowerCase().startsWith("ur")) {
        setLocaleState("ur");
      }
      const savedTheme = localStorage.getItem("viewearn_theme");
      if (savedTheme === "dark") {
        setDarkMode(true);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const dir = locale === "ur" ? "rtl" : "ltr";
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    try {
      localStorage.setItem("viewearn_locale", locale);
      document.cookie = `viewearn_locale=${locale}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {
      // ignore
    }
  }, [locale]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    try {
      localStorage.setItem("viewearn_theme", darkMode ? "dark" : "light");
    } catch {
      // ignore
    }
  }, [darkMode]);

  function setLocale(next: Locale) {
    setLocaleState(next);
  }

  function toggleLocale() {
    setLocaleState((prev) => (prev === "en" ? "ur" : "en"));
  }

  function toggleDarkMode() {
    setDarkMode((prev) => !prev);
  }

  function t(key: string): string {
    return translations[locale]?.[key] || translations.en[key] || key;
  }

  return (
    <LanguageContext.Provider
      value={{
        locale,
        dir: locale === "ur" ? "rtl" : "ltr",
        setLocale,
        toggleLocale,
        t,
        darkMode,
        toggleDarkMode,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
