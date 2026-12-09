"use client";

import { useEffect } from "react";
import { useLanguage } from "./language-provider";
import type { LocalizedString } from "@/types/portfolio";

interface SeoUpdaterProps {
  title: LocalizedString;
  description: LocalizedString;
}

export function SeoUpdater({ title, description }: SeoUpdaterProps) {
  const { locale, pick, isHydrated } = useLanguage();

  useEffect(() => {
    if (!isHydrated) return;

    const nextTitle = pick(title);
    const nextDescription = pick(description);

    document.title = nextTitle;

    const updateMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) {
        el.setAttribute("content", content);
      }
    };

    updateMeta('meta[name="description"]', nextDescription);
    updateMeta('meta[property="og:title"]', nextTitle);
    updateMeta('meta[property="og:description"]', nextDescription);
    updateMeta('meta[name="twitter:title"]', nextTitle);
    updateMeta('meta[name="twitter:description"]', nextDescription);
    updateMeta(
      'meta[property="og:locale"]',
      locale === "id" ? "id_ID" : "en_US"
    );
  }, [locale, pick, title, description, isHydrated]);

  return null;
}
