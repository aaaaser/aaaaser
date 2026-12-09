import type { Metadata } from "next";
import { profileData } from "@/data/profile";
import { technologiesData } from "@/data/technologies";
import { getPublishedProjects } from "@/data/projects";
import { getSortedTimeline } from "@/data/timeline";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { TechStackSection } from "@/components/tech-stack-section";
import { ProjectsSection } from "@/components/projects-section";
import { TimelineSection } from "@/components/timeline/timeline-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { SeoUpdater } from "@/components/seo-updater";
import { translations } from "@/i18n/translations";
import { buildMultilingualMetadata, resolveLocaleParam } from "@/lib/seo/metadata";

interface HomePageProps {
  searchParams: Promise<{ lang?: string | string[] }>;
}

export async function generateMetadata({ searchParams }: HomePageProps): Promise<Metadata> {
  const params = await searchParams;
  const locale = resolveLocaleParam(params?.lang);
  return buildMultilingualMetadata({
    path: "/",
    title: translations[locale].seo.homeTitle,
    description: translations[locale].seo.homeDescription,
    locale,
  });
}

export default function HomePage() {
  const projects = getPublishedProjects();
  const timelineItems = getSortedTimeline("all");

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 flex flex-col font-sans selection:bg-neutral-900 selection:text-white dark:selection:bg-neutral-100 dark:selection:text-neutral-900 transition-colors duration-200">
      <SeoUpdater
        title={{
          id: translations.id.seo.homeTitle,
          en: translations.en.seo.homeTitle,
        }}
        description={{
          id: translations.id.seo.homeDescription,
          en: translations.en.seo.homeDescription,
        }}
      />

      {/* Top Fixed Navbar */}
      <Navbar siteName={profileData.brandName} githubUrl={profileData.githubUrl} />

      <main className="flex-1 w-full">
        {/* 1. Hero Section with Aceternity Ripple Effect */}
        <HeroSection profile={profileData} />

        {/* 2. About Section */}
        <AboutSection profile={profileData} />

        {/* 3. Tech Stack Section */}
        <TechStackSection technologies={technologiesData} />

        {/* 4. Projects Section */}
        <ProjectsSection projects={projects.slice(0, 3)} />

        {/* 5. My Journey / Perjalanan Saya Timeline Section */}
        <TimelineSection items={timelineItems} showFullLink />

        {/* 6. Contact Section */}
        <ContactSection
          email={profileData.email}
          location={profileData.location}
          availableForWork={profileData.availableForWork}
        />
      </main>

      {/* Footer */}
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
