import type { MetadataRoute } from "next";
import { PUBLIC_PAGES, SITE_URL } from "./site/config";
import { GUIDES } from "./site/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-30");
  const pages = PUBLIC_PAGES.map((p) => ({
    url: p.path === "/" ? SITE_URL : `${SITE_URL}${p.path}`,
    lastModified,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
  const guides = GUIDES.map((g) => ({ url: `${SITE_URL}/guides/${g.slug}`, lastModified, changeFrequency: "monthly" as const, priority: 0.7 }));
  return [...pages, ...guides];
}
