import { mainService } from "../models/content.ts";
import type { Project } from "../models/project.ts";
/** "Residential interiors in Anakapalli", or without the place when we do not have it. */
export const projectLine = (p: Project) => `${p.sector} ${p.discipline.toLowerCase()}${p.city ? ` in ${p.city}` : ""}`;
export const presentProject = (p: Project) => ({
  slug: p.slug, name: p.name, photo: p.photo, summary: p.summary, tags: [p.sector, p.discipline], href: `/projects/${p.slug}`,
  line: projectLine(p), sample: !!p.sample, type: mainService(p.discipline),
  facts: [["Location", p.city], ["Space", p.sector], ["Our work", p.discipline], ["Finishes", p.finishes]].filter(([, v]) => v),
});
export type ProjectView = ReturnType<typeof presentProject>;
