"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Briefcase,
  GraduationCap,
  MapPin,
  Calendar,
  CheckCircle2,
  Award,
  ArrowRight,
  Info,
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { cn } from "@/lib/utils";
import type { Locale, TimelineItem } from "@/types/portfolio";

type TimelineFilter = "all" | "work" | "education";

interface TimelineSectionProps {
  items: TimelineItem[];
  showFullLink?: boolean;
  isStandalonePage?: boolean;
}

const MONTH_NAMES: Record<Locale, string[]> = {
  id: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};

function formatTimelineDate(dateStr: string, locale: Locale): string {
  if (dateStr.includes("-")) {
    const [year, monthStr] = dateStr.split("-");
    const monthIndex = Number(monthStr) - 1;
    if (monthIndex >= 0 && monthIndex < 12) {
      return `${MONTH_NAMES[locale][monthIndex]} ${year}`;
    }
  }
  return dateStr;
}

function parseDateWeight(dateStr: string): number {
  const [yearPart, monthPart] = dateStr.split("-");
  const year = Number(yearPart) || 0;
  const month = Number(monthPart) || 1;
  return year * 100 + month;
}

function TimelineCardItem({ item, index }: { item: TimelineItem; index: number }) {
  const { locale, t, pick, pickArray } = useLanguage();
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(
    () => typeof window !== "undefined" && typeof IntersectionObserver === "undefined"
  );

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isWork = item.type === "work";
  const Icon = isWork ? Briefcase : GraduationCap;
  const startFormatted = formatTimelineDate(item.startDate, locale);
  const endFormatted = item.endDate
    ? formatTimelineDate(item.endDate, locale)
    : t.journey.presentLabel;
  const dateRange = `${startFormatted} — ${endFormatted}`;
  const yearMarker = item.startDate.split("-")[0];

  const achievements = pickArray(item.achievements);
  const responsibilities = isWork ? pickArray(item.responsibilities) : [];

  return (
    <div
      ref={cardRef}
      style={{ transitionDelay: `${Math.min(index * 60, 240)}ms` }}
      className={cn(
        "relative pl-12 sm:pl-16 transition-all duration-500 ease-out",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      )}
    >
      {/* Timeline Node Icon */}
      <div
        className={cn(
          "absolute left-0 top-1.5 size-9 sm:size-11 rounded-xl border flex items-center justify-center transition-colors shadow-2xs z-10",
          isWork
            ? "border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100"
            : "border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 text-neutral-700 dark:text-neutral-300"
        )}
        aria-hidden="true"
      >
        <Icon className="size-4 sm:size-5" />
      </div>

      {/* Card Container */}
      <article className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-5 sm:p-7 hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors space-y-5">
        {/* Top Meta Row: Category, Year Marker, Status & Optional Placeholder Notice */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pb-4 border-b border-neutral-100 dark:border-neutral-900">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium border",
                isWork
                  ? "border-neutral-300 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100"
                  : "border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/60 text-neutral-700 dark:text-neutral-300"
              )}
            >
              <Icon className="size-3" />
              <span>{isWork ? t.journey.workLabel : t.journey.educationLabel}</span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 bg-white dark:bg-neutral-950">
              <Calendar className="size-3" />
              <span>{dateRange}</span>
            </span>

            {item.current ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300">
                <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>{isWork ? t.journey.presentLabel : t.journey.ongoingLabel}</span>
              </span>
            ) : (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400">
                {!isWork && item.status ? pick(item.status) : t.journey.completedLabel}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {item.isPlaceholder && (
              <span
                title={t.journey.placeholderTooltip}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono border border-amber-200 dark:border-amber-900/70 bg-amber-50/70 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 cursor-help"
              >
                <Info className="size-3" />
                <span>{t.journey.placeholderBadge}</span>
              </span>
            )}
            <span className="text-xs font-mono font-bold text-neutral-400 dark:text-neutral-500">
              {yearMarker}
            </span>
          </div>
        </div>

        {/* Title, Institution & Location */}
        <div className="space-y-1.5">
          <h3 className="text-lg sm:text-xl font-bold font-mono tracking-tight text-neutral-900 dark:text-neutral-100">
            {isWork ? pick(item.position) : pick(item.degree)}
          </h3>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 font-medium">
            <span>{pick(item.institution)}</span>
            {!isWork && (
              <span className="text-neutral-500 dark:text-neutral-400 font-normal">
                &bull; {t.journey.majorLabel}: {pick(item.major)}
              </span>
            )}
            <span className="inline-flex items-center gap-1 text-xs font-mono text-neutral-500 dark:text-neutral-400">
              <MapPin className="size-3.5" />
              <span>{pick(item.location)}</span>
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
          {pick(item.description)}
        </p>

        {/* Responsibilities (Work) & Achievements (Work + Education) */}
        <div
          className={cn(
            "grid grid-cols-1 gap-5 pt-2",
            isWork && responsibilities.length > 0 && achievements.length > 0
              ? "md:grid-cols-2"
              : ""
          )}
        >
          {isWork && responsibilities.length > 0 && (
            <div className="space-y-2.5">
              <h4 className="text-[11px] font-mono uppercase tracking-wider font-semibold text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5" />
                <span>{t.journey.responsibilitiesLabel}</span>
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                {responsibilities.map((resp, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span className="mt-1.5 size-1.5 rounded-full bg-neutral-400 dark:bg-neutral-600 shrink-0" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {achievements.length > 0 && (
            <div className="space-y-2.5">
              <h4 className="text-[11px] font-mono uppercase tracking-wider font-semibold text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5">
                <Award className="size-3.5" />
                <span>{t.journey.achievementsLabel}</span>
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                {achievements.map((ach, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span className="mt-1.5 size-1.5 rounded-full bg-emerald-500/80 shrink-0" />
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Related Skills / Technologies (Work) */}
        {isWork && item.technologies.length > 0 && (
          <div className="pt-4 border-t border-neutral-100 dark:border-neutral-900 flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 mr-1">
              {t.journey.skillsLabel}:
            </span>
            {item.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 rounded text-[11px] font-mono border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </article>
    </div>
  );
}

export function TimelineSection({
  items,
  showFullLink = true,
  isStandalonePage = false,
}: TimelineSectionProps) {
  const [filter, setFilter] = useState<TimelineFilter>("all");
  const { t } = useLanguage();

  const filteredItems = useMemo(() => {
    const subset =
      filter === "all" ? [...items] : items.filter((item) => item.type === filter);

    return subset.sort((a, b) => {
      if (a.current !== b.current) {
        return a.current ? -1 : 1;
      }
      const endA = a.endDate ? parseDateWeight(a.endDate) : 999999;
      const endB = b.endDate ? parseDateWeight(b.endDate) : 999999;
      if (endA !== endB) return endB - endA;
      return parseDateWeight(b.startDate) - parseDateWeight(a.startDate);
    });
  }, [items, filter]);

  const filterTabs: Array<{ key: TimelineFilter; label: string }> = [
    { key: "all", label: t.journey.filters.all },
    { key: "work", label: t.journey.filters.work },
    { key: "education", label: t.journey.filters.education },
  ];

  const HeadingTag = isStandalonePage ? "h1" : "h2";

  return (
    <section
      id="journey"
      className={cn(
        "max-w-6xl mx-auto",
        isStandalonePage
          ? "w-full"
          : "py-24 px-4 sm:px-6 border-t border-neutral-200/80 dark:border-neutral-800/80"
      )}
    >
      {/* Section Header + Filter Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 uppercase tracking-wider">
            <span className="size-1.5 rounded-full bg-neutral-400" />
            <span>{t.journey.badge}</span>
          </div>
          <HeadingTag
            className={cn(
              "font-bold tracking-tight text-neutral-900 dark:text-neutral-100",
              isStandalonePage ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl"
            )}
          >
            {t.journey.heading}
          </HeadingTag>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
            {t.journey.subtitle}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          {/* Filter Tabs: [ Semua | Pekerjaan | Pendidikan ] / [ All | Work | Education ] */}
          <div
            role="tablist"
            aria-label={t.journey.heading}
            className="flex flex-wrap gap-1.5 p-1 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-100/60 dark:bg-neutral-900/60 text-xs font-mono"
          >
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                role="tab"
                type="button"
                aria-selected={filter === tab.key}
                onClick={() => setFilter(tab.key)}
                className={cn(
                  "px-3.5 py-1.5 rounded-md transition-all font-medium whitespace-nowrap cursor-pointer",
                  filter === tab.key
                    ? "bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 shadow-2xs font-semibold"
                    : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {showFullLink && (
            <Link
              href="/journey"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors whitespace-nowrap"
            >
              <span>{t.journey.viewFullJourney}</span>
              <ArrowRight className="size-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* Chronological Helper Note */}
      <div className="mb-8 text-[11px] font-mono text-neutral-400 dark:text-neutral-500">
        {t.journey.showingSummary}
      </div>

      {/* Vertical Timeline List */}
      {filteredItems.length === 0 ? (
        <div className="rounded-xl border border-dashed border-neutral-300 dark:border-neutral-800 p-12 text-center text-neutral-500 font-mono text-sm">
          {t.journey.emptyState}
        </div>
      ) : (
        <div className="relative space-y-8">
          {/* Vertical Connecting Line */}
          <div
            aria-hidden="true"
            className="absolute left-[18px] sm:left-[22px] top-3 bottom-3 w-px bg-neutral-200 dark:bg-neutral-800"
          />

          {filteredItems.map((item, idx) => (
            <TimelineCardItem key={item.id} item={item} index={idx} />
          ))}
        </div>
      )}
    </section>
  );
}
