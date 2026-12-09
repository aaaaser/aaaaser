"use client";

import React from "react";
import { useLanguage } from "./language-provider";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className={cn(
        "inline-flex items-center rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-100/80 dark:bg-neutral-900/80 p-0.5 text-[11px] font-mono",
        className
      )}
    >
      <button
        type="button"
        onClick={() => setLocale("id")}
        aria-pressed={locale === "id"}
        aria-label={t.nav.switchToIdTooltip}
        title={t.nav.switchToIdTooltip}
        className={cn(
          "px-2.5 h-7 rounded-full transition-all cursor-pointer flex items-center justify-center",
          locale === "id"
            ? "bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 shadow-xs font-semibold"
            : "text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200"
        )}
      >
        ID
      </button>
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        aria-label={t.nav.switchToEnTooltip}
        title={t.nav.switchToEnTooltip}
        className={cn(
          "px-2.5 h-7 rounded-full transition-all cursor-pointer flex items-center justify-center",
          locale === "en"
            ? "bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 shadow-xs font-semibold"
            : "text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200"
        )}
      >
        EN
      </button>
    </div>
  );
}
