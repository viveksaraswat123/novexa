import type { MetadataRoute } from "next";

const BASE = "https://novexa-global.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1.0, freq: "weekly" },
    { path: "/about", priority: 0.9, freq: "monthly" },
    { path: "/services", priority: 0.9, freq: "monthly" },
    { path: "/services/procurement-solutions", priority: 0.8, freq: "monthly" },
    { path: "/services/global-sourcing", priority: 0.8, freq: "monthly" },
    { path: "/services/vendor-management", priority: 0.8, freq: "monthly" },
    { path: "/services/import-export-consulting", priority: 0.8, freq: "monthly" },
    { path: "/services/supply-chain-support", priority: 0.8, freq: "monthly" },
    { path: "/services/trade-facilitation", priority: 0.8, freq: "monthly" },
    { path: "/industries", priority: 0.85, freq: "monthly" },
    { path: "/industries/manufacturing", priority: 0.75, freq: "monthly" },
    { path: "/industries/electronics", priority: 0.75, freq: "monthly" },
    { path: "/industries/consumer-goods", priority: 0.75, freq: "monthly" },
    { path: "/industries/industrial-equipment", priority: 0.75, freq: "monthly" },
    { path: "/industries/textiles", priority: 0.75, freq: "monthly" },
    { path: "/industries/automotive", priority: 0.75, freq: "monthly" },
    { path: "/case-studies", priority: 0.8, freq: "monthly" },
    { path: "/contact", priority: 0.95, freq: "weekly" },
  ] as const;

  return routes.map(({ path, priority, freq }) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: freq as MetadataRoute.Sitemap[number]["changeFrequency"],
    priority,
  }));
}
