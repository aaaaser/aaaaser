import type { Locale } from "@/types/portfolio";

export const DEFAULT_LOCALE: Locale = "id";

export const SUPPORTED_LOCALES: readonly Locale[] = ["id", "en"] as const;

export const LOCALE_STORAGE_KEY = "portfolio-locale";

export const LOCALE_META: Record<
  Locale,
  {
    code: Locale;
    label: string;
    shortLabel: string;
    htmlLang: string;
    ogLocale: string;
  }
> = {
  id: {
    code: "id",
    label: "Bahasa Indonesia",
    shortLabel: "ID",
    htmlLang: "id-ID",
    ogLocale: "id_ID",
  },
  en: {
    code: "en",
    label: "English",
    shortLabel: "EN",
    htmlLang: "en",
    ogLocale: "en_US",
  },
};

export function isValidLocale(value: string | null | undefined): value is Locale {
  return value === "id" || value === "en";
}
