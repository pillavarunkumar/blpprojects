import "server-only";
import { cache } from "react";
import { BUILT_IN, query, validId } from "./db";
import { slugify, type Project } from "../project";

/** Every project, hidden ones too. */
export const allProjects = () => query<Project>("SELECT * FROM projects ORDER BY sort, id");
/** Projects on the website. If the database cannot be reached, the built-in ones show instead. */
export const listProjects = cache(() => query<Project>("SELECT * FROM projects WHERE published = 1 ORDER BY sort, id")
  .catch((e: Error) => { console.error("Projects not read:", e.message); return BUILT_IN; }));
export const findProject = async (slug: string) => (await listProjects()).find((p) => p.slug === slug) ?? null;
export const projectById = async (id: number) => (validId(id) ? (await query<Project>("SELECT * FROM projects WHERE id = ?", id))[0] : null) ?? null;
export async function saveProject(p: Omit<Project, "id" | "slug">, id: number | null) {
  const v = [p.name, p.city, p.sector, p.discipline, p.summary, p.finishes, p.photo, p.sample, p.published, p.sort];
  if (id) return void (await query("UPDATE projects SET name=?,city=?,sector=?,discipline=?,summary=?,finishes=?,photo=?,sample=?,published=?,sort=? WHERE id=?", ...v, id));
  const base = slugify(p.name);
  let slug = base;
  for (let i = 2; (await query("SELECT 1 FROM projects WHERE slug = ?", slug)).length; i++) slug = `${base}-${i}`;
  await query("INSERT INTO projects (name,city,sector,discipline,summary,finishes,photo,sample,published,sort,slug) VALUES (?,?,?,?,?,?,?,?,?,?,?)", ...v, slug);
}
export const deleteProject = async (id: number) => void (await query("DELETE FROM projects WHERE id = ?", id));
