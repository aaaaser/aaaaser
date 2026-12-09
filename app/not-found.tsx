"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/components/language-provider";
import { profileData } from "@/data/profile";

export default function NotFound() {
  const { locale } = useLanguage();

  const title =
    locale === "id" ? "Halaman Tidak Ditemukan" : "Page Not Found";
  const description =
    locale === "id"
      ? "Halaman yang Anda cari tidak tersedia atau telah dipindahkan."
      : "The page you are looking for is unavailable or has been moved.";
  const backLabel =
    locale === "id" ? "Kembali ke Beranda" : "Back to Home";

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 flex flex-col font-sans">
      <Navbar siteName={profileData.brandName} githubUrl={profileData.githubUrl} />

      <main className="flex-1 flex flex-col items-center justify-center px-4 text-center pt-20">
        <div className="space-y-4 max-w-md">
          <div className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
            404
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
            {title}
          </h1>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            {description}
          </p>
          <div className="pt-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-mono font-medium hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
            >
              <ArrowLeft className="size-3.5" />
              <span>{backLabel}</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer
        siteName={profileData.brandName}
        githubUrl={profileData.githubUrl}
        linkedinUrl={profileData.linkedinUrl}
        instagramUrl={profileData.instagramUrl}
        email={profileData.email}
      />
    </div>
  );
}
