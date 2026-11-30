import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LegalPage } from "../../legal/Legal";
import { JsonLd } from "../../site/parts";
import { COMPANY, PLAY_URL, SITE_NAME, SITE_URL, TECHBYTEX_URL } from "../../site/config";
import { GUIDES, guideBySlug } from "../../site/guides";

export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = guideBySlug((await params).slug);
  if (!g) return {};
  const path = `/guides/${g.slug}`;
  return {
    title: g.title,
    description: g.description,
    keywords: g.keywords,
    alternates: { canonical: path },
    robots: { index: true, follow: true },
    openGraph: { title: g.title, description: g.description, url: path, type: "article", siteName: SITE_NAME, locale: "en_IN" },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = guideBySlug((await params).slug);
  if (!g) notFound();
  const url = `${SITE_URL}/guides/${g.slug}`;
  const related = g.related.map((s) => guideBySlug(s)).filter((x): x is NonNullable<typeof x> => !!x);

  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "Article", headline: g.h1, description: g.description, mainEntityOfPage: url, inLanguage: "en-IN",
      dateModified: "2026-11-30", datePublished: "2026-11-30",
      author: { "@type": "Organization", name: COMPANY, url: TECHBYTEX_URL },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
        { "@type": "ListItem", position: 3, name: g.h1, item: url },
      ],
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: g.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];

  return (
    <LegalPage title={g.h1}>
      <JsonLd data={jsonLd} />
      <p className="guide-intro">{g.intro}</p>
      <a href={PLAY_URL} className="guide-cta">Try FocusX free for 3 days</a>

      {g.sections.map((s) => (
        <section key={s.h2}>
          <h2>{s.h2}</h2>
          {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
          {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
        </section>
      ))}

      <h2>Frequently asked questions</h2>
      {g.faq.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <a href={PLAY_URL} className="guide-cta">Get FocusX on Google Play</a>

      <h2>Keep reading</h2>
      <ul>
        {related.map((r) => <li key={r.slug}><Link href={`/guides/${r.slug}`}>{r.h1}</Link></li>)}
        <li><Link href="/guides">All study guides</Link></li>
      </ul>
    </LegalPage>
  );
}
