import type { MetadataRoute } from "next";

const SITE_URL = "https://lumencover.com";

const routes = [
  { path: "/", priority: 1 },
  { path: "/about", priority: 0.8 },
  { path: "/coverage", priority: 0.9 },
  { path: "/quote", priority: 0.9 },
  { path: "/contact", priority: 0.7 },
  { path: "/legal/privacy", priority: 0.4 },
  { path: "/legal/terms", priority: 0.4 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: r.priority,
  }));
}
