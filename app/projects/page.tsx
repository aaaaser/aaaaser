import type { Metadata } from "next";
import { profileData } from "@/data/profile";
import { getPublishedProjects } from "@/data/projects";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ProjectsClientView } from "@/components/projects-client-view";
import { ProjectsPageHeader } from "@/components/page-headers";
import { translations } from "@/i18n/translations";
import { buildMultilingualMetadata, resolveLocaleParam } from "@/lib/seo/metadata";

interface ProjectsPageProps {
  searchParams: Promise<{ lang?: string | string[] }>;
}

export async function generateMetadata({ searchParams }: ProjectsPageProps): Promise<Metadata> {
  const params = await searchParams;
  const locale = resolveLocaleParam(params?.lang);
  return buildMultilingualMetadata({
    path: "/projects",
    title: translations[locale].seo.projectsTitle,
    description: translations[locale].seo.projectsDescription,
    locale,
  });
}

export default function ProjectsPage() {
  const projects = getPublishedProjects();

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 flex flex-col font-sans">
      <Navbar siteName={profileData.brandName} githubUrl={profileData.githubUrl} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-28 pb-20">
        <ProjectsPageHeader />

        {/* Interactive Filterable Projects Grid */}
        <ProjectsClientView projects={projects} />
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
