/** Public-site facts in one place: used by the header, footer, policy pages, sitemap and structured data. */
export const SITE_NAME = "FocusX";
export const SITE_URL = (process.env.SITE_URL ?? "https://focusx.techbytex.in").replace(/\/$/, "");
export const PLAY_URL = process.env.PLAY_STORE_URL ?? "https://play.google.com/store/apps/details?id=com.techbytex.foues";

/** Who runs the business. Razorpay and customers both look for this on the Contact page. */
export const OWNER = "Chandan Bhardwaj";
export const COMPANY = "TechByteX";
export const TECHBYTEX_URL = process.env.TECHBYTEX_URL ?? "https://techbytex.in";

/** Optional details for the Contact page. Set them in the server environment; a missing one is simply not shown. */
export function contactDetails() {
  return {
    email: process.env.CONTACT_EMAIL ?? "",
    phone: process.env.CONTACT_PHONE ?? "",
    address: process.env.BUSINESS_ADDRESS ?? "",
  };
}

/** Pages that exist for the public. Keep in step with the sitemap and the footer. */
export const PUBLIC_PAGES = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  { path: "/guides", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/contact", priority: 0.6, changeFrequency: "yearly" as const },
  { path: "/privacy", priority: 0.5, changeFrequency: "yearly" as const },
  { path: "/terms", priority: 0.5, changeFrequency: "yearly" as const },
  { path: "/refund-policy", priority: 0.5, changeFrequency: "yearly" as const },
  { path: "/shipping-policy", priority: 0.4, changeFrequency: "yearly" as const },
  { path: "/delete-account", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/site-map", priority: 0.2, changeFrequency: "monthly" as const },
];
