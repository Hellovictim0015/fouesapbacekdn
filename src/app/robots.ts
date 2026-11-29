import type { MetadataRoute } from "next";
import { SITE_URL } from "./site/config";

/** Search engines may read the public site; the admin panel, the API and one-time join links stay out of the index. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/v1/", "/join/", "/health"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
