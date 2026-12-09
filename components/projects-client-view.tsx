"use client";

import React, { useState, useMemo } from "react";
import { ProjectCard } from "@/components/project-card";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "./language-provider";
import type { ProjectItem } from "@/types/portfolio";

export function ProjectsClientView({ projects }: { projects: ProjectItem[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryKey, setSelectedCategoryKey] = useState("all");
  const { t, pick } = useLanguage();

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    map.set("all", t.projects.allCategory);
    projects.forEach((p) => {
      if (p.categoryKey && !map.has(p.categoryKey)) {
        map.set(p.categoryKey, pick(p.category));
      }
    });
    return Array.from(map.entries()).map(([key, label]) => ({ key, label }));
  }, [projects, t.projects.allCategory, pick]);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return projects.filter((p) => {
      const matchesCategory =
        selectedCategoryKey === "all" || p.categoryKey === selectedCategoryKey;
      const localizedTitle = pick(p.title).toLowerCase();
      const localizedExcerpt = pick(p.excerpt).toLowerCase();
      const matchesSearch =
        localizedTitle.includes(query) ||
        localizedExcerpt.includes(query) ||
        p.technologies.some((tech) => tech.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [projects, selectedCategoryKey, searchQuery, pick]);

  return (
    <div className="space-y-8">
      {/* Search & Category Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between pb-6 border-b border-neutral-200 dark:border-neutral-800">
        {/* Search input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-neutral-400" />
          <input
            type="text"
            placeholder={t.projects.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/70 text-sm focus:outline-none focus:ring-1 focus:ring-neutral-900 dark:focus:ring-neutral-100 font-mono transition-colors"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5 p-1 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-100/60 dark:bg-neutral-900/60 text-xs font-mono">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setSelectedCategoryKey(cat.key)}
              className={cn(
                "px-3 py-1.5 rounded-md transition-all font-medium whitespace-nowrap cursor-pointer",
                selectedCategoryKey === cat.key
                  ? "bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 shadow-2xs font-semibold"
                  : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results summary */}
      <div className="flex items-center justify-between text-xs font-mono text-neutral-500">
        <span>
          {t.projects.showingPrefix} {filteredProjects.length} {t.projects.ofLabel}{" "}
          {projects.length} {t.projects.projectsUnit}
        </span>
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="text-neutral-900 dark:text-neutral-100 underline hover:no-underline cursor-pointer"
          >
            {t.projects.clearSearch}
          </button>
        )}
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-xl border border-dashed border-neutral-300 dark:border-neutral-800 p-16 text-center text-neutral-500 font-mono text-sm">
          {t.projects.noSearchResults}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
