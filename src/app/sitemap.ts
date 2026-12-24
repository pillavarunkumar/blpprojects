import type { MetadataRoute } from "next";
import { listProjects } from "@/models/server/projects";
export const dynamic = "force-dynamic";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.SITE_URL || "http://localhost:4173").replace(/\/$/, "");
  return ["", "/projects", "/services", "/about", "/brochures", "/contact", ...listProjects().map((p) => `/projects/${p.slug}`)].map((u) => ({ url: base + u }));
}
