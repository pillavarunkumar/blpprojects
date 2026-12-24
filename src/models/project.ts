export interface Project {
  id: number; slug: string; name: string; city: string; sector: string; discipline: string;
  summary: string; finishes: string; photo: string; sample: number; published: number; sort: number;
}
export const SECTORS = ["Residential", "Commercial"];
export const DISCIPLINES = ["Interiors", "Construction"];
export const slugify = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project";
