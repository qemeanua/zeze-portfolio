import { describe, expect, it } from "vitest";

import { getProjectSlug } from "@/lib/project-slug";
import type { ProjectEntry } from "@/lib/portfolio-types";

const firstProject = { title: "North Star App", slug: "", published: true } as ProjectEntry;
const secondProject = { title: "North Star App", slug: "", published: true } as ProjectEntry;
const projects = [firstProject, secondProject];

describe("project detail URLs", () => {
  it("creates a readable URL from a project title", () => {
    expect(getProjectSlug({ title: "North Star App" })).toBe("north-star-app");
  });

  it("uses an admin-provided slug", () => {
    expect(getProjectSlug({ title: "North Star App", slug: "north-star-v2" })).toBe("north-star-v2");
  });

  it("keeps matching project titles on distinct routes", () => {
    expect(getProjectSlug(firstProject, 0, projects)).toBe("north-star-app-1");
    expect(getProjectSlug(secondProject, 1, projects)).toBe("north-star-app-2");
  });
});
