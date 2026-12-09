import type { MetadataRoute } from "next";
import { getPublishedProjects } from "@/data/projects";
import { getSiteBaseUrl } from "@/lib/seo/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteBaseUrl();
  const lastModified = new Date();

  const staticRoutes = ["/", "/about", "/projects", "/journey"];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => {
    const cleanUrl = `${baseUrl}${route === "/" ? "" : route}`;
    return {
      url: cleanUrl || baseUrl,
      lastModified,
      changeFrequency: route === "/" ? "weekly" : "monthly",
      priority: route === "/" ? 1 : 0.8,
      alternates: {
        languages: {
          "id-ID": `${cleanUrl || baseUrl}?lang=id`,
          en: `${cleanUrl || baseUrl}?lang=en`,
        },
      },
    };
  });

  const projectEntries: MetadataRoute.Sitemap = getPublishedProjects().map((project) => {
    const url = `${baseUrl}/projects/${project.slug}`;
    return {
      url,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: {
        languages: {
          "id-ID": `${url}?lang=id`,
          en: `${url}?lang=en`,
        },
      },
    };
  });

  return [...staticEntries, ...projectEntries];
}
