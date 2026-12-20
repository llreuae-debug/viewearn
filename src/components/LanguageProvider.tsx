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
  fontScale: number;
  increaseFont: () => void;
  decreaseFont: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  dir: "ltr",
  setLocale: () => {},
  toggleLocale: () => {},
  t: (key: string) => translations.en[key] || key,
  darkMode: false,
  toggleDarkMode: () => {},
  fontScale: 1,
  increaseFont: () => {},
  decreaseFont: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [darkMode, setDarkMode] = useState(false);
  const [fontScale, setFontScale] = useState(1);
  const [suggestUrdu, setSuggestUrdu] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("viewearn_locale") as Locale | null;
      if (saved === "en" || saved === "ur") {
        setLocaleState(saved);
      } else if (navigator.language?.toLowerCase().startsWith("ur")) {
        setSuggestUrdu(true);
      }
      const savedTheme = localStorage.getItem("viewearn_theme");
      if (savedTheme === "dark") setDarkMode(true);
      const savedScale = Number(localStorage.getItem("viewearn_font_scale"));
      if (savedScale >= 0.85 && savedScale <= 1.25) setFontScale(savedScale);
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

  useEffect(() => {
    document.documentElement.style.setProperty("--ve-font-scale", String(fontScale));
    try {
      localStorage.setItem("viewearn_font_scale", String(fontScale));
    } catch {
      // ignore
    }
  }, [fontScale]);

  function setLocale(next: Locale) {
    setLocaleState(next);
    setSuggestUrdu(false);
  }

  function toggleLocale() {
    setLocaleState((prev) => (prev === "en" ? "ur" : "en"));
    setSuggestUrdu(false);
  }

  function toggleDarkMode() {
    setDarkMode((prev) => !prev);
  }

  function increaseFont() {
    setFontScale((s) => Math.min(1.25, Math.round((s + 0.08) * 100) / 100));
  }

  function decreaseFont() {
    setFontScale((s) => Math.max(0.88, Math.round((s - 0.08) * 100) / 100));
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
        fontScale,
        increaseFont,
        decreaseFont,
      }}
    >
      {suggestUrdu && locale === "en" && (
        <div
          dir="rtl"
          lang="ur"
          className="bg-[#0B2A6F] text-white text-xs py-2 px-4 flex items-center justify-center gap-3 border-b border-amber-400/30"
        >
          <span>کیا آپ یہ ویب سائٹ آسان اردو میں دیکھنا چاہتے ہیں؟</span>
          <button
            type="button"
            onClick={() => setLocale("ur")}
            className="px-3 py-1 rounded-lg bg-[#2EC13A] text-white font-bold cursor-pointer"
          >
            اردو میں دیکھیں
          </button>
          <button
            type="button"
            onClick={() => setSuggestUrdu(false)}
            className="text-slate-300 hover:text-white cursor-pointer"
          >
            بند کریں
          </button>
        </div>
      )}
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
