import type { Metadata, Viewport } from "next";
import { COMPANY, OWNER, SITE_NAME, SITE_URL } from "./site/config";
import "./globals.css";

const DESCRIPTION =
  "FocusX is the study focus app for Indian students: block Instagram Reels, YouTube Shorts and distracting apps, run a focus timer, plan your day and chat with an AI study buddy.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "FocusX: Study Focus App & Reels Blocker for Students", template: "%s | FocusX" },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: OWNER }],
  creator: COMPANY,
  publisher: COMPANY,
  category: "education",
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_IN", title: "FocusX: Study Focus App & Reels Blocker", description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: "FocusX: Study Focus App & Reels Blocker", description: DESCRIPTION },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION, other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0a1a12" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
