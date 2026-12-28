import type { MetadataRoute } from "next";
import { SITE_URL } from "@/models/site";
import { listProjects } from "@/models/server/projects";
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return ["", "/construction", "/interiors", "/projects", "/services", "/about", "/brochures", "/contact", ...(await listProjects()).map((p) => `/projects/${p.slug}`)].map((u) => ({ url: SITE_URL + u }));
}
