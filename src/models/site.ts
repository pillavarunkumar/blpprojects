/** The site's public address: SITE_URL, or the address Vercel gives it. */
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (process.env.SITE_URL || (host ? `https://${host}` : "http://localhost:4173")).replace(/\/$/, "");
