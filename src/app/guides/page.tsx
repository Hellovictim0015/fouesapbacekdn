import Link from "next/link";
import { LegalPage, legalMetadata } from "../legal/Legal";
import { GUIDES } from "../site/guides";

export const metadata = legalMetadata(
  "Study guides for students: focus, app blocking & planners",
  "Practical guides for JEE, NEET, UPSC and board exam students: block Reels and Shorts, use a Pomodoro timer, plan your day and stop phone addiction.",
  "/guides",
);

export default function Guides() {
  return (
    <LegalPage title="Study guides for students">
      <p>Short, practical guides on studying without distractions, for JEE, NEET, UPSC, board exams and college. Each one shows how FocusX helps.</p>
      <div className="guide-grid">
        {GUIDES.map((g) => (
          <Link key={g.slug} href={`/guides/${g.slug}`} className="guide-card">
            <b>{g.h1}</b>
            <span>{g.description}</span>
          </Link>
        ))}
      </div>
    </LegalPage>
  );
}
