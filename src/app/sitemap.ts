import type { MetadataRoute } from "next";
import { SITE_URL } from "@/models/site";
import { listProjects } from "@/models/server/projects";
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await listProjects();
  return [
    ...["", "/construction", "/interiors", "/projects", "/services", "/about", "/brochures", "/contact"].map((u) => ({ url: SITE_URL + u })),
    ...projects.map((p) => ({ url: `${SITE_URL}/projects/${p.slug}`, images: [new URL(p.photo, SITE_URL).href] })),
  ];
}
