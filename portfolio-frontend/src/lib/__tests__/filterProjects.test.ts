import { describe, it, expect } from "vitest";
import { filterProjectsByTech, getAllTechnologies } from "../filterProjects";
import type { Project } from "@/types/content";

function makeProject(overrides: Partial<Project>): Project {
  return {
    id: "test", title: "Test", tagline: "", description: "", problem: "", solution: "",
    technologies: [], myRole: "", thumbnail: "", gallery: [], featured: false,
    ...overrides,
  };
}

describe("filterProjectsByTech", () => {
  const projects = [
    makeProject({ id: "a", technologies: ["React", "Node.js"] }),
    makeProject({ id: "b", technologies: ["Python", "Pandas"] }),
    makeProject({ id: "c", technologies: ["React", "TypeScript"] }),
  ];

  it("returns all projects when tech is null", () => {
    expect(filterProjectsByTech(projects, null)).toHaveLength(3);
  });

  it("returns only projects using the given technology", () => {
    expect(filterProjectsByTech(projects, "React").map((p) => p.id)).toEqual(["a", "c"]);
  });

  it("matches case-insensitively", () => {
    expect(filterProjectsByTech(projects, "react").map((p) => p.id)).toEqual(["a", "c"]);
  });

  it("returns an empty array when nothing matches", () => {
    expect(filterProjectsByTech(projects, "Rust")).toHaveLength(0);
  });
});

describe("getAllTechnologies", () => {
  it("returns a deduplicated, alphabetically sorted list", () => {
    const projects = [
      makeProject({ technologies: ["React", "Node.js"] }),
      makeProject({ technologies: ["React", "TypeScript"] }),
    ];
    expect(getAllTechnologies(projects)).toEqual(["Node.js", "React", "TypeScript"]);
  });

  it("returns an empty array for no projects", () => {
    expect(getAllTechnologies([])).toEqual([]);
  });
});