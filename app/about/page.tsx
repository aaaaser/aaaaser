import type { Metadata } from "next";
import { profileData } from "@/data/profile";
import { technologiesData } from "@/data/technologies";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AboutSection } from "@/components/about-section";
import { TechStackSection } from "@/components/tech-stack-section";
import { BilingualBreadcrumb } from "@/components/page-headers";
import { translations } from "@/i18n/translations";
import { buildMultilingualMetadata, resolveLocaleParam } from "@/lib/seo/metadata";

interface AboutPageProps {
  searchParams: Promise<{ lang?: string | string[] }>;
}

export async function generateMetadata({ searchParams }: AboutPageProps): Promise<Metadata> {
  const params = await searchParams;
  const locale = resolveLocaleParam(params?.lang);
  return buildMultilingualMetadata({
    path: "/about",
    title: translations[locale].seo.aboutTitle,
    description: translations[locale].seo.aboutDescription,
    locale,
  });
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 flex flex-col font-sans">
      <Navbar siteName={profileData.brandName} githubUrl={profileData.githubUrl} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-28 pb-20">
        <BilingualBreadcrumb labelKey="about" />

        {/* About Main Component */}
        <AboutSection profile={profileData} />

        {/* Tech Stack */}
        <TechStackSection technologies={technologiesData} />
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
