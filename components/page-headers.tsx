"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { SeoUpdater } from "@/components/seo-updater";
import { translations } from "@/i18n/translations";

export function BilingualBreadcrumb({ labelKey }: { labelKey: "about" | "projects" | "journey" }) {
  const { t } = useLanguage();

  const label =
    labelKey === "about"
      ? t.about.backToHome
      : labelKey === "projects"
      ? t.projects.backToHome
      : t.journey.backToHome;

  const titleObj = {
    id:
      labelKey === "about"
        ? translations.id.seo.aboutTitle
        : labelKey === "projects"
        ? translations.id.seo.projectsTitle
        : translations.id.seo.journeyTitle,
    en:
      labelKey === "about"
        ? translations.en.seo.aboutTitle
        : labelKey === "projects"
        ? translations.en.seo.projectsTitle
        : translations.en.seo.journeyTitle,
  };

  const descObj = {
    id:
      labelKey === "about"
        ? translations.id.seo.aboutDescription
        : labelKey === "projects"
        ? translations.id.seo.projectsDescription
        : translations.id.seo.journeyDescription,
    en:
      labelKey === "about"
        ? translations.en.seo.aboutDescription
        : labelKey === "projects"
        ? translations.en.seo.projectsDescription
        : translations.en.seo.journeyDescription,
  };

  return (
    <>
      <SeoUpdater title={titleObj} description={descObj} />
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 mb-8 transition-colors"
      >
        <ArrowLeft className="size-3.5" />
        <span>{label}</span>
      </Link>
    </>
  );
}

export function ProjectsPageHeader() {
  const { t } = useLanguage();

  return (
    <div className="mb-10 space-y-4">
      <BilingualBreadcrumb labelKey="projects" />

      <div>
        <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 uppercase tracking-wider mb-2">
          <span className="size-1.5 rounded-full bg-neutral-400" />
          <span>{t.projects.allProjectsBadge}</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 mb-3">
          {t.projects.allProjectsTitle}
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400 text-base max-w-2xl">
          {t.projects.allProjectsDescription}
        </p>
      </div>
    </div>
  );
}
