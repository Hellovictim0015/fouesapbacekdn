import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "../site/SiteFooter";
import { SiteHeader } from "../site/SiteHeader";
import { PLAY_URL, SITE_NAME, contactDetails } from "../site/config";
import "../landing/landing.css";

/** Shared frame for the public policy pages: the site header and footer around a readable column. Plain server components. */
export const legalMetadata = (title: string, description: string, path: string): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  robots: { index: true, follow: true }, // unlike the admin panel, these are meant to be found
  openGraph: { title: `${title} | ${SITE_NAME}`, description, url: path, type: "website" },
});

export const UPDATED = "30 November 2026";

/** Set CONTACT_EMAIL in the server environment; the pages say so loudly if it is missing rather than showing a fake address. */
export function contactEmail(): string {
  return contactDetails().email;
}

export function Contact() {
  const email = contactEmail();
  return email ? <a href={`mailto:${email}`}>{email}</a> : <strong>[contact email not configured: set CONTACT_EMAIL on the server]</strong>;
}

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="lp lp-legal-page">
      <SiteHeader playUrl={PLAY_URL} />
      <main className="legal">
        <p className="crumb"><Link href="/">Home</Link> / {title}</p>
        <h1>{title}</h1>
        <p className="muted">Last updated {UPDATED}</p>
        {children}
      </main>
      <SiteFooter playUrl={PLAY_URL} />
    </div>
  );
}
