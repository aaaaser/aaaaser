import type { Metadata } from "next";
import { profileData } from "@/data/profile";
import { getSortedTimeline } from "@/data/timeline";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { TimelineSection } from "@/components/timeline/timeline-section";
import { BilingualBreadcrumb } from "@/components/page-headers";
import { translations } from "@/i18n/translations";
import { buildMultilingualMetadata, resolveLocaleParam } from "@/lib/seo/metadata";

interface JourneyPageProps {
  searchParams: Promise<{ lang?: string | string[] }>;
}

export async function generateMetadata({ searchParams }: JourneyPageProps): Promise<Metadata> {
  const params = await searchParams;
  const locale = resolveLocaleParam(params?.lang);
  return buildMultilingualMetadata({
    path: "/journey",
    title: translations[locale].seo.journeyTitle,
    description: translations[locale].seo.journeyDescription,
    locale,
  });
}

export default function JourneyPage() {
  const timelineItems = getSortedTimeline("all");

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 flex flex-col font-sans">
      <Navbar siteName={profileData.brandName} githubUrl={profileData.githubUrl} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-28 pb-20">
        <BilingualBreadcrumb labelKey="journey" />

        <TimelineSection
          items={timelineItems}
          showFullLink={false}
          isStandalonePage
        />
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
