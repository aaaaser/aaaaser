"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Layers, CheckCircle2, AlertTriangle, Lightbulb } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { useLanguage } from "./language-provider";
import { SeoUpdater } from "./seo-updater";
import type { ProfileData, ProjectItem } from "@/types/portfolio";

interface ProjectDetailClientViewProps {
  project: ProjectItem;
  profile: ProfileData;
}

export function ProjectDetailClientView({ project, profile }: ProjectDetailClientViewProps) {
  const { t, pick, pickArray } = useLanguage();

  const title = pick(project.title);
  const excerpt = pick(project.excerpt);
  const description = pick(project.description);
  const features = pickArray(project.features);
  const challenges = pick(project.challenges);
  const solutions = pick(project.solutions);
  const category = pick(project.category);

  return (
    <>
      <SeoUpdater
        title={{
          id: `${project.title.id} — ${t.seo.siteName}`,
          en: `${project.title.en} — ${t.seo.siteName}`,
        }}
        description={project.excerpt}
      />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-28 pb-20">
        {/* Breadcrumb Back Link */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 mb-8 transition-colors group"
        >
          <ArrowLeft className="size-3.5 group-hover:-translate-x-0.5 transition-transform" />
          <span>{t.projects.backToAllProjects}</span>
        </Link>

        {/* Project Header */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-100/70 dark:bg-neutral-900/70 text-neutral-800 dark:text-neutral-200 font-medium">
                  {category}
                </span>
                {project.featured && (
                  <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 font-medium">
                    {t.projects.featuredBadge}
                  </span>
                )}
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 font-sans">
                {title}
              </h1>
            </div>

            {/* Action Links */}
            <div className="flex items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs font-mono font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors shadow-2xs"
                >
                  <GithubIcon className="size-4" />
                  <span>{t.projects.sourceCode}</span>
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-mono font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors shadow-xs"
                >
                  <ExternalLink className="size-4" />
                  <span>{t.projects.liveDemo}</span>
                </a>
              )}
            </div>
          </div>

          <p className="text-lg text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed">
            {excerpt}
          </p>

          {/* Cover Showcase Image */}
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 shadow-sm bg-neutral-100 dark:bg-neutral-900">
            <Image
              src={project.imageUrl}
              alt={title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Project Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 pt-6">
            {/* Main Long Description, Features, Challenges & Solutions */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-xl font-bold font-mono tracking-tight text-neutral-900 dark:text-neutral-100 mb-4">
                  {t.projects.overviewHeading}
                </h2>
                <div className="prose prose-neutral dark:prose-invert max-w-none text-neutral-700 dark:text-neutral-300 font-sans leading-relaxed space-y-4">
                  {description.split("\n\n").map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              {features.length > 0 && (
                <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-6 space-y-4">
                  <h2 className="text-lg font-bold font-mono tracking-tight text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                    <CheckCircle2 className="size-4 text-emerald-500" />
                    <span>{t.projects.featuresHeading}</span>
                  </h2>
                  <ul className="space-y-2.5 text-sm text-neutral-600 dark:text-neutral-400">
                    {features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="mt-2 size-1.5 rounded-full bg-neutral-400 dark:bg-neutral-600 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 p-6 space-y-3">
                  <h3 className="text-sm font-bold font-mono uppercase tracking-wider text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                    <AlertTriangle className="size-4 text-amber-500" />
                    <span>{t.projects.challengesHeading}</span>
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {challenges}
                  </p>
                </div>

                <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 p-6 space-y-3">
                  <h3 className="text-sm font-bold font-mono uppercase tracking-wider text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                    <Lightbulb className="size-4 text-emerald-500" />
                    <span>{t.projects.solutionsHeading}</span>
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {solutions}
                  </p>
                </div>
              </div>
            </div>

            {/* Tech Stack & Meta Sidebar */}
            <div className="space-y-6">
              <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/40 space-y-4">
                <h3 className="font-mono font-bold text-xs uppercase tracking-wider text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                  <Layers className="size-4" />
                  <span>{t.projects.technologiesUsed}</span>
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-mono border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 space-y-3 font-mono text-xs">
                <div className="text-neutral-400 uppercase text-[10px] tracking-wider">
                  {t.projects.authorHeading}
                </div>
                <div className="font-bold text-neutral-900 dark:text-neutral-100">
                  {profile.name} (@{profile.brandName})
                </div>
                <div className="text-neutral-500">{pick(profile.roleTitle)}</div>
                <div className="pt-2 border-t border-neutral-100 dark:border-neutral-900 text-[11px] text-neutral-400">
                  {t.projects.authorNote}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
