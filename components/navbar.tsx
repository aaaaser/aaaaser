"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { LanguageSwitcher } from "./language-switcher";
import { useLanguage } from "./language-provider";
import { GithubIcon } from "./icons";
import { cn } from "@/lib/utils";

interface NavbarProps {
  siteName?: string;
  githubUrl?: string | null;
}

export function Navbar({
  siteName = "aaaaser",
  githubUrl = "https://github.com/aaaaser",
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: t.nav.about, href: "/#about" },
    { label: t.nav.techStack, href: "/#tech-stack" },
    { label: t.nav.projects, href: "/projects" },
    { label: t.nav.journey, href: "/journey" },
    { label: t.nav.contact, href: "/#contact" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-200",
        scrolled
          ? "bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 shadow-sm"
          : "bg-white/80 dark:bg-neutral-950/80 backdrop-blur-xs border-b border-transparent"
      )}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
        {/* Logo / Brand */}
        <Link
          href="/"
          className="flex items-center gap-2 font-mono font-bold text-base tracking-tight text-neutral-900 dark:text-neutral-100 group shrink-0"
        >
          <span className="size-2 rounded-full bg-neutral-900 dark:bg-neutral-100 group-hover:scale-125 transition-transform" />
          <span>{siteName}</span>
          <span className="text-neutral-400 font-normal text-xs ml-0.5">/dev</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 rounded-md text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors font-medium text-xs tracking-wide whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}

          <div className="h-4 w-px bg-neutral-200 dark:bg-neutral-800 mx-1.5" />

          {/* Language Switcher [ ID | EN ] */}
          <LanguageSwitcher className="mr-1" />

          {/* Theme Toggle */}
          <ThemeToggle className="mr-1" />

          {/* GitHub Shortcut */}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              title={t.hero.githubTooltip}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors whitespace-nowrap"
            >
              <GithubIcon className="size-3.5" />
              <span>{t.nav.githubProfile}</span>
              <ArrowUpRight className="size-3" />
            </a>
          )}
        </nav>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-1.5 shrink-0">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? t.nav.closeMenuLabel : t.nav.openMenuLabel}
            className="p-2 rounded-md border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-4 pt-2 pb-6 space-y-2 animate-in slide-in-from-top-4 duration-200">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-md text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          {githubUrl && (
            <div className="pt-2 border-t border-neutral-100 dark:border-neutral-900 flex flex-col gap-2">
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-md text-xs font-semibold bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900"
              >
                <GithubIcon className="size-3.5" />
                <span>{t.nav.githubProfile}</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
