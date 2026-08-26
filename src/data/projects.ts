/**
 * ─────────────────────────────────────────────────────────────
 *  PROJECTS DATA MODEL
 *
 *  Real projects to be added once client confirms specific
 *  project details, photographs and descriptions.
 * ─────────────────────────────────────────────────────────────
 */

export type ProjectStatus = "Completed" | "Ongoing";

export interface Project {
  slug: string;
  name: string;
  location: string;
  /** Primary discipline — used for filtering */
  category: "planning" | "construction" | "jv";
  /** Additional tags — used for filtering */
  tags: ("completed" | "ongoing")[];
  type: string; // e.g. "Residential Apartment"
  area: string; // e.g. "12,400 sq.ft"
  status: ProjectStatus;
  completionYear?: string;
  client?: string;
  scope: string[]; // services provided
  overview: string;
  description: string[];
  cover: string;
  gallery: string[];
  beforeAfter?: { before: string; after: string };
  video?: string;
  mapQuery?: string;
}

export const projects: Project[] = [];

export const projectFilters = [
  { id: "all", label: "All" },
  { id: "planning", label: "Planning" },
  { id: "construction", label: "Construction" },
  { id: "jv", label: "JV" },
  { id: "completed", label: "Completed" },
  { id: "ongoing", label: "Ongoing" },
] as const;

export type ProjectFilterId = (typeof projectFilters)[number]["id"];

export function filterProjects(filter: ProjectFilterId): Project[] {
  if (filter === "all") return projects;
  return projects.filter(
    (p) => p.category === filter || p.tags.includes(filter as "completed" | "ongoing"),
  );
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
