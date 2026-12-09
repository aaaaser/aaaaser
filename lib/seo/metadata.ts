import type { Metadata } from "next";
import { translations } from "@/i18n/translations";
import { DEFAULT_LOCALE, LOCALE_META, isValidLocale } from "@/i18n/config";
import type { Locale } from "@/types/portfolio";

export function getSiteBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.replace(/\/+$/, "")}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL.replace(/\/+$/, "")}`;
  }
  return "https://aaaaser.vercel.app";
}

export function resolveLocaleParam(langParam?: string | string[]): Locale {
  const raw = Array.isArray(langParam) ? langParam[0] : langParam;
  return isValidLocale(raw) ? raw : DEFAULT_LOCALE;
}

export function buildMultilingualMetadata({
  path,
  title,
  description,
  locale,
  imageUrl,
}: {
  path: string;
  title: string;
  description: string;
  locale: Locale;
  imageUrl?: string;
}): Metadata {
  const baseUrl = getSiteBaseUrl();
  const normalizedPath = path === "/" ? "" : path;
  const canonicalUrl = `${baseUrl}${normalizedPath || "/"}`;
  const idUrl = `${baseUrl}${normalizedPath || "/"}?lang=id`;
  const enUrl = `${baseUrl}${normalizedPath || "/"}?lang=en`;
  const meta = LOCALE_META[locale];
  const alternateLocale = locale === "id" ? "en_US" : "id_ID";

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "id-ID": idUrl,
        en: enUrl,
        "x-default": canonicalUrl,
      },
    },
    openGraph: {
      type: "website",
      siteName: translations[locale].seo.siteName,
      title,
      description,
      url: canonicalUrl,
      locale: meta.ogLocale,
      alternateLocale: [alternateLocale],
      ...(imageUrl ? { images: [{ url: imageUrl }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  };
}
