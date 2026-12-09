"use client";

import React from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/components/icons";
import { useLanguage } from "./language-provider";

interface FooterProps {
  siteName?: string;
  githubUrl?: string | null;
  linkedinUrl?: string | null;
  instagramUrl?: string | null;
  email?: string;
}

export function Footer({
  siteName = "aaaaser",
  githubUrl,
  linkedinUrl,
  instagramUrl,
  email,
}: FooterProps) {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="w-full border-t border-neutral-200 dark:border-neutral-800 bg-white/50 dark:bg-neutral-950/50 backdrop-blur-xs transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand & Note */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-emerald-500" />
            <span className="font-mono font-bold text-sm text-neutral-900 dark:text-neutral-100">
              {siteName}
            </span>
            <span className="text-neutral-400 text-xs font-mono">&copy; {currentYear}</span>
          </div>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 font-sans text-center md:text-left">
            {t.footer.note}
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-mono text-neutral-600 dark:text-neutral-400">
          <Link
            href="/#about"
            className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          >
            {t.footer.about}
          </Link>
          <Link
            href="/#tech-stack"
            className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          >
            {t.footer.techStack}
          </Link>
          <Link
            href="/projects"
            className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          >
            {t.footer.projects}
          </Link>
          <Link
            href="/journey"
            className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          >
            {t.footer.journey}
          </Link>
          <Link
            href="/#contact"
            className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          >
            {t.footer.contact}
          </Link>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-3">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={t.footer.githubTooltip}
              title={t.footer.githubTooltip}
              className="p-2 rounded-md border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
            >
              <GithubIcon className="size-4" />
            </a>
          )}
          {linkedinUrl && (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={t.footer.linkedinTooltip}
              title={t.footer.linkedinTooltip}
              className="p-2 rounded-md border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
            >
              <LinkedinIcon className="size-4" />
            </a>
          )}
          {instagramUrl && (
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={t.footer.instagramTooltip}
              title={t.footer.instagramTooltip}
              className="p-2 rounded-md border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
            >
              <InstagramIcon className="size-4" />
            </a>
          )}
          {email && (
            <a
              href={`mailto:${email}`}
              aria-label={t.footer.emailTooltip}
              title={t.footer.emailTooltip}
              className="p-2 rounded-md border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
            >
              <Mail className="size-4" />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
