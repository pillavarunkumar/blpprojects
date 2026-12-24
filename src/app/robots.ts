import type { MetadataRoute } from "next";
import { SITE_URL } from "@/models/site";
export const dynamic = "force-dynamic";
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: "*", disallow: "/admin" }, sitemap: SITE_URL + "/sitemap.xml" }; }
