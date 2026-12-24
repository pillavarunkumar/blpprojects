import "server-only";
import { db } from "./db";
import { slugify, type Project } from "../project";

const rows = (x: unknown) => (x as Project[]).map((r) => ({ ...r }));
export const listProjects = (all = false) => rows(db().prepare(`SELECT * FROM projects ${all ? "" : "WHERE published = 1"} ORDER BY sort, id`).all());
export const findProject = (slug: string) => listProjects().find((p) => p.slug === slug) ?? null;
export const projectById = (id: number) => rows([db().prepare("SELECT * FROM projects WHERE id = ?").get(id)].filter(Boolean))[0] ?? null;
export function saveProject(p: Omit<Project, "id" | "slug">, id: number | null) {
  const v = [p.name, p.city, p.sector, p.discipline, p.summary, p.finishes, p.photo, p.sample, p.published, p.sort];
  if (id) return void db().prepare("UPDATE projects SET name=?,city=?,sector=?,discipline=?,summary=?,finishes=?,photo=?,sample=?,published=?,sort=? WHERE id=?").run(...v, id);
  const base = slugify(p.name);
  let slug = base;
  for (let i = 2; db().prepare("SELECT 1 FROM projects WHERE slug = ?").get(slug); i++) slug = `${base}-${i}`;
  db().prepare("INSERT INTO projects (name,city,sector,discipline,summary,finishes,photo,sample,published,sort,slug) VALUES (?,?,?,?,?,?,?,?,?,?,?)").run(...v, slug);
}
export const deleteProject = (id: number) => void db().prepare("DELETE FROM projects WHERE id = ?").run(id);
