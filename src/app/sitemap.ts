import type { MetadataRoute } from "next";
import { SITE_URL } from "@/models/site";
import { listProjects } from "@/models/server/projects";
export const dynamic = "force-dynamic";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/projects", "/services", "/about", "/brochures", "/contact", ...listProjects().map((p) => `/projects/${p.slug}`)].map((u) => ({ url: SITE_URL + u }));
}
