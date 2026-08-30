import type { Project } from "@/types/content";

export function filterProjectsByTech(projects: Project[], tech: string | null): Project[] {
  if (!tech) return projects;
  const needle = tech.trim().toLowerCase();
  return projects.filter((p) => p.technologies.some((t) => t.toLowerCase() === needle));
}

export function getAllTechnologies(projects: Project[]): string[] {
  const set = new Set<string>();
  projects.forEach((p) => p.technologies.forEach((t) => set.add(t)));
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}