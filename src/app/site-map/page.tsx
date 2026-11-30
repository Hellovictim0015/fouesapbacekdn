import Link from "next/link";
import { LegalPage, legalMetadata } from "../legal/Legal";
import { GUIDES } from "../site/guides";

export const metadata = legalMetadata("Sitemap", "Every page on the FocusX website in one list.", "/site-map");

const MAIN = [
  { href: "/", label: "Home" },
  { href: "/#features", label: "Features" },
  { href: "/#how", label: "How it works" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
  { href: "/guides", label: "Study guides" },
  { href: "/contact", label: "Contact us" },
];
const POLICIES = [
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms & conditions" },
  { href: "/refund-policy", label: "Cancellation & refund policy" },
  { href: "/shipping-policy", label: "Shipping & delivery policy" },
  { href: "/delete-account", label: "Delete your account" },
];

export default function SiteMap() {
  return (
    <LegalPage title="Sitemap">
      <h2>FocusX</h2>
      <ul>{MAIN.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
      <h2>Study guides</h2>
      <ul>{GUIDES.map((g) => <li key={g.slug}><Link href={`/guides/${g.slug}`}>{g.h1}</Link></li>)}</ul>
      <h2>Policies</h2>
      <ul>{POLICIES.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
      <p className="muted">Search engines can read the XML version at <a href="/sitemap.xml">/sitemap.xml</a>.</p>
    </LegalPage>
  );
}
