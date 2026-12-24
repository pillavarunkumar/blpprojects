import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Keeps project photos crisp. The default is 75.
  images: { qualities: [90] },
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
  // Uploads are limited to 8 MB; this leaves room for the other form fields.
  experimental: { serverActions: { bodySizeLimit: "9mb" } },
  // These pages are now part of the Contact page.
  async redirects() { return ["/estimate", "/requirements"].map((source) => ({ source, destination: "/contact", permanent: false })); },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      ],
    }];
  },
};

export default nextConfig;
