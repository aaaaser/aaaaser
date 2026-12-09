export type Locale = "id" | "en";

export interface LocalizedString {
  id: string;
  en: string;
}

export interface LocalizedStringArray {
  id: string[];
  en: string[];
}

export interface ProfileData {
  name: string;
  brandName: string;
  roleTitle: LocalizedString;
  heroBadge: LocalizedString;
  heroTitle: LocalizedString;
  heroSubtitle: LocalizedString;
  heroDescription: LocalizedString;
  shortDescription: LocalizedString;
  bio: LocalizedString;
  avatarUrl: string;
  location: LocalizedString;
  experienceYears: LocalizedString;
  email: string;
  githubUrl: string;
  linkedinUrl?: string | null;
  instagramUrl?: string | null;
  websiteUrl?: string | null;
  resumeUrl?: string | null;
  availableForWork: boolean;
}

export interface TechnologyItem {
  id: number;
  name: string;
  iconName: string;
  category: "Frontend" | "Backend" | "Database" | "DevOps & Cloud" | "Tools";
  description: LocalizedString;
  proficiency: LocalizedString;
  displayOrder: number;
  featured: boolean;
}

export interface ProjectItem {
  id: number;
  title: LocalizedString;
  slug: string;
  excerpt: LocalizedString;
  description: LocalizedString;
  features: LocalizedStringArray;
  challenges: LocalizedString;
  solutions: LocalizedString;
  imageUrl: string;
  categoryKey: string;
  category: LocalizedString;
  githubUrl?: string | null;
  demoUrl?: string | null;
  technologies: string[];
  featured: boolean;
  published: boolean;
  displayOrder: number;
}

export type TimelineCategory = "work" | "education";

export interface WorkTimelineItem {
  id: string;
  type: "work";
  position: LocalizedString;
  institution: LocalizedString;
  location: LocalizedString;
  startDate: string; // Format: YYYY-MM or YYYY
  endDate: string | null;
  current: boolean;
  description: LocalizedString;
  responsibilities: LocalizedStringArray;
  achievements: LocalizedStringArray;
  technologies: string[];
  isPlaceholder?: boolean;
}

export interface EducationTimelineItem {
  id: string;
  type: "education";
  institution: LocalizedString;
  degree: LocalizedString;
  major: LocalizedString;
  location: LocalizedString;
  startDate: string; // Format: YYYY-MM or YYYY
  endDate: string | null;
  current: boolean;
  status: LocalizedString;
  description: LocalizedString;
  achievements: LocalizedStringArray;
  isPlaceholder?: boolean;
}

export type TimelineItem = WorkTimelineItem | EducationTimelineItem;
