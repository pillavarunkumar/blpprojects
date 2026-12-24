import type { MetadataRoute } from "next";
export const dynamic = "force-dynamic";
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: "*", disallow: "/admin" }, sitemap: (process.env.SITE_URL || "http://localhost:4173").replace(/\/$/, "") + "/sitemap.xml" }; }
