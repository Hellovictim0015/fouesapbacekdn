import type { MetadataRoute } from "next";
import { PUBLIC_PAGES, SITE_URL } from "./site/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-30");
  return PUBLIC_PAGES.map((p) => ({
    url: p.path === "/" ? SITE_URL : `${SITE_URL}${p.path}`,
    lastModified,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
