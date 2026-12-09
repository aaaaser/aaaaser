"use client";

import React, { createContext, useContext, useEffect, useCallback, useSyncExternalStore } from "react";
import type { Locale, LocalizedString, LocalizedStringArray } from "@/types/portfolio";
import type { TranslationDictionary } from "@/i18n/types";
import {
  DEFAULT_LOCALE,
  LOCALE_META,
  LOCALE_STORAGE_KEY,
  isValidLocale,
} from "@/i18n/config";
import { translations } from "@/i18n/translations";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslationDictionary;
  pick: (value: LocalizedString) => string;
  pickArray: (value: LocalizedStringArray) => string[];
  isHydrated: boolean;
}

const LOCALE_CHANGE_EVENT = "portfolio-locale-change";

const emptySubscribe = () => () => {};

function subscribeLocale(callback: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === LOCALE_STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(LOCALE_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(LOCALE_CHANGE_EVENT, callback);
  };
}

function getClientLocaleSnapshot(): Locale {
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (isValidLocale(urlLang)) {
      return urlLang;
    }
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isValidLocale(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_LOCALE;
}

function getServerLocaleSnapshot(): Locale {
  return DEFAULT_LOCALE;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: DEFAULT_LOCALE,
  setLocale: () => {},
  t: translations[DEFAULT_LOCALE],
  pick: (value) => value[DEFAULT_LOCALE],
  pickArray: (value) => value[DEFAULT_LOCALE],
  isHydrated: false,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getClientLocaleSnapshot,
    getServerLocaleSnapshot
  );

  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  // Sync external DOM attribute with active locale
  useEffect(() => {
    document.documentElement.lang = LOCALE_META[locale].htmlLang;
  }, [locale]);

  const setLocale = useCallback((nextLocale: Locale) => {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
      // Clean ?lang= parameter from URL if user explicitly toggles via UI
      const url = new URL(window.location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.set("lang", nextLocale);
        window.history.replaceState({}, "", url.toString());
      }
      window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const pick = useCallback(
    (value: LocalizedString) => value[locale] || value[DEFAULT_LOCALE],
    [locale]
  );

  const pickArray = useCallback(
    (value: LocalizedStringArray) => value[locale] || value[DEFAULT_LOCALE],
    [locale]
  );

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        t: translations[locale],
        pick,
        pickArray,
        isHydrated,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
