import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { profileData } from "@/data/profile";
import { getProjectBySlug, getPublishedProjects } from "@/data/projects";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ProjectDetailClientView } from "@/components/project-detail-client-view";
import { translations } from "@/i18n/translations";
import { buildMultilingualMetadata, resolveLocaleParam } from "@/lib/seo/metadata";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string | string[] }>;
}

export function generateStaticParams() {
  return getPublishedProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
  searchParams,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const sp = await searchParams;
  const locale = resolveLocaleParam(sp?.lang);
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: translations[locale].seo.projectNotFoundTitle,
      description: translations[locale].seo.projectNotFoundDescription,
    };
  }

  return buildMultilingualMetadata({
    path: `/projects/${project.slug}`,
    title: `${project.title[locale]} — ${translations[locale].seo.siteName}`,
    description: project.excerpt[locale],
    locale,
    imageUrl: project.imageUrl,
  });
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 flex flex-col font-sans">
      <Navbar siteName={profileData.brandName} githubUrl={profileData.githubUrl} />

      <ProjectDetailClientView project={project} profile={profileData} />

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
