import type { Metadata } from "next";
import Link from "next/link";
import { publicPrices } from "./site/prices";
import { GUIDES } from "./site/guides";
import { SiteFooter } from "./site/SiteFooter";
import { SiteHeader } from "./site/SiteHeader";
import { Bolt, JsonLd, PlayArrow } from "./site/parts";
import { OWNER, COMPANY, PLAY_URL, SITE_NAME, SITE_URL, TECHBYTEX_URL } from "./site/config";
import "./landing/landing.css";

export const dynamic = "force-dynamic"; // prices are edited in the admin panel


export const metadata: Metadata = {
  title: { absolute: "FocusX: Study Focus App & Reels Blocker for JEE, NEET Students" },
  description:
    "FocusX is the study focus app for Indian students. Block Instagram Reels, YouTube Shorts and distracting apps, run a focus timer, plan your day and chat with an AI study buddy. 3 days free on Android.",
  keywords: [
    "study focus app", "app blocker for students", "block Instagram Reels", "block YouTube Shorts", "study timer app", "pomodoro timer for students",
    "JEE preparation app", "NEET preparation app", "UPSC study app", "parental control app for studying", "screen time app for students", "AI study buddy", "FocusX",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "FocusX: Study Focus App & Reels Blocker for Students",
    description: "Block Reels, Shorts and distracting apps while you study. Focus timer, planner and AI study buddy. 3 days free.",
    url: "/", type: "website", siteName: SITE_NAME, locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Icon({ d, size = 26 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
      <path d={d} />
    </svg>
  );
}

const Tick = () => (
  <span className="lp-tick">
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#0a1a12" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
  </span>
);

const FEATURES = [
  { tone: "lime", title: "Focus timer", text: "Start a session, pick your time, and everything distracting goes quiet until you are done.", d: "M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z" },
  { tone: "dark", title: "App blocking", text: "Choose the apps that eat your hours. During a session they simply do not open.", d: "M12 3a9 9 0 100 18 9 9 0 000-18zM5.6 5.6l12.8 12.8" },
  { tone: "pink", title: "Kill Shorts & Reels", text: "Keep YouTube for lectures but block just the Shorts and Reels feeds.", d: "M4 6h16M4 12h10M4 18h6M17 14l4 4m0-4l-4 4" },
  { tone: "mint", title: "Screen-time stats", text: "See where the day went, which apps took it, and how your focus time grows week by week.", d: "M5 20V10m7 10V4m7 16v-7" },
  { tone: "amber", title: "Study planner", text: "Plan your sessions, get a reminder exactly when each one starts, and tick them off.", d: "M5 4h14v16H5zM9 2v4m6-4v4M9 12l2 2 4-4" },
  { tone: "lime", title: "AI study buddy", text: "Stuck, tired or tempted? Buddy explains, motivates and helps you plan, in English or Hinglish.", d: "M21 12a8 8 0 01-11.5 7.2L4 20l1-4.5A8 8 0 1121 12z" },
] as const;

const STEPS = [
  { n: 1, color: "#c8f560", title: "Pick your distractions", text: "Choose the apps and feeds to block. Takes a minute, once." },
  { n: 2, color: "#8ff0b4", title: "Start the timer", text: "Set your study time and go. Blocked apps stay shut until it ends." },
  { n: 3, color: "#ff8fd8", title: "Watch your streak grow", text: "Every finished session builds your streak and your stats." },
] as const;

const EXAMS = [
  { title: "JEE Main & Advanced", text: "Long Physics, Chemistry and Maths sessions with Reels and Shorts blocked, plus a planner for your daily targets." },
  { title: "NEET", text: "Stay on Biology, Physics and Chemistry revision with a streak that rewards showing up every day." },
  { title: "UPSC & government exams", text: "A calm, distraction-free timer for the long hours of GS, CSAT and optional preparation." },
  { title: "Class 10 & 12 Boards", text: "Block the apps that eat your evenings and let a parent keep an eye on your study time if you want." },
  { title: "College, GATE & CAT", text: "Add your own exam or subject, plan lectures and assignments, and see exactly where your screen time goes." },
  { title: "Parents", text: "Add up to 3 children on one plan, see how long they focus each day, and keep the app from being uninstalled without your code." },
] as const;

const FAQ = [
  { q: "Which phones does FocusX work on?", a: "Any Android phone running Android 8.0 or newer." },
  { q: "Why does it ask for the Accessibility permission?", a: "Android only lets an app notice which app is open, and close a blocked one, through Accessibility. FocusX uses it only to block the apps you chose while a session runs. It does not read your messages or what you type." },
  { q: "Can I block only Reels and Shorts, not the whole app?", a: "Yes. You can block just the Shorts and Reels feeds and keep the rest of the app for studying." },
  { q: "What happens after the free trial?", a: "You get 3 days free. After that the plan you chose renews monthly through Razorpay (UPI, card or net banking). Cancel any time inside the app and you are not charged again." },
  { q: "Is it only for JEE and NEET students?", a: "No. FocusX is for any student who wants fewer distractions, from school to college to exam prep." },
  { q: "Is FocusX a good app blocker for students in India?", a: "Yes. FocusX is built only for students: it blocks the apps and feeds you pick while a study session runs, keeps a streak, and starts with 3 free days. It works in English and Hindi." },
  { q: "Does FocusX work as a Pomodoro study timer?", a: "Yes. Choose a normal timer, a stopwatch or Pomodoro mode (focus, then a 5 minute break). Blocking pauses during the break and comes back when it ends." },
  { q: "Can my parent keep an eye on me?", a: "Yes. With the Parent plan, a parent can add up to 3 children, pause or monitor them, and keep FocusX from being uninstalled without the parent's code." },
];

export default async function Landing() {
  const price = await publicPrices();

  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "SoftwareApplication", name: SITE_NAME, url: SITE_URL,
      applicationCategory: "EducationalApplication", operatingSystem: "Android 8.0+", inLanguage: ["en", "hi"],
      description: "Study focus app for students: app blocker, Reels and Shorts blocker, focus timer, planner and AI study buddy.",
      downloadUrl: PLAY_URL, installUrl: PLAY_URL,
      publisher: { "@type": "Organization", name: COMPANY, url: TECHBYTEX_URL },
      offers: [
        { "@type": "Offer", name: "Student plan", price: String(price.student), priceCurrency: "INR", url: `${SITE_URL}/#pricing` },
        { "@type": "Offer", name: "Parent plan", price: String(price.parent), priceCurrency: "INR", url: `${SITE_URL}/#pricing` },
      ],
    },
    { "@context": "https://schema.org", "@type": "Organization", name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/icon.svg`, founder: { "@type": "Person", name: OWNER }, parentOrganization: { "@type": "Organization", name: COMPANY, url: TECHBYTEX_URL } },
    { "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];

  return (
    <div className="lp">
      <JsonLd data={jsonLd} />
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=DM+Sans:wght@400;500;600;700&display=swap" />

      <SiteHeader playUrl={PLAY_URL} />

      <section className="lp-hero">
        <div className="lp-hero-copy">
          <div className="lp-tags">
            <span className="lp-tag mint">Made for students</span>
            <span className="lp-tag pink">Android</span>
            <span className="lp-tag line">3 days free</span>
          </div>
          <h1 className="lp-h1">Study.<br /><span>Don&apos;t scroll.</span></h1>
          <p className="lp-lead">FocusX locks away the apps that steal your study time, kills Shorts and Reels, and gives you a timer, a planner and an AI buddy that keeps you going.</p>
          <div className="lp-hero-actions">
            <a href={PLAY_URL} className="lp-play">
              <PlayArrow />
              <span className="lp-play-text"><small>GET IT ON</small><b>Google Play</b></span>
            </a>
            <span className="lp-fine">Free for 3 days, then from ₹{price.student}/month</span>
          </div>
        </div>

        <div className="lp-hero-art" aria-hidden="true">
          <div className="lp-blob" />
          <div className="lp-phone">
            <div className="lp-phone-top"><b>FocusX</b><span className="lp-streak">12 day streak</span></div>
            <div className="lp-goal">
              <Bolt size={34} />
              <div><small>TODAY&apos;S GOAL</small><b>2h 30m of deep focus</b></div>
            </div>
            <div className="lp-start">Start focus</div>
            <div className="lp-buddy"><span>Buddy:</span> One more chapter and you have earned a break. You&apos;ve got this.</div>
            <div className="lp-tiles">
              <div className="lp-tile mint"><small>Focused</small><b>4h 10m</b></div>
              <div className="lp-tile dark"><small>Reels saved</small><b>1h 05m</b></div>
            </div>
          </div>
          <span className="lp-locked">Instagram is blocked</span>
        </div>
      </section>

      <div className="lp-stripe" aria-hidden="true">
        <div><span>BLOCK APPS</span><span>★</span><span>KILL REELS</span><span>★</span><span>BEAT THE SCROLL</span><span>★</span><span>STUDY MORE</span></div>
      </div>

      <section className="lp-problem">
        <h2 className="lp-h2 tight">Five more minutes turned into two hours.</h2>
        <p>You open your phone to check one thing. Then it is Reels, then Shorts, then midnight. Willpower alone loses to apps built by thousands of engineers. FocusX takes the choice away while you study, so the work actually gets done.</p>
      </section>

      <section id="features" className="lp-features">
        <h2 className="lp-h2">Everything you need to <span>actually focus</span>.</h2>
        <div className="lp-grid">
          {FEATURES.map((f) => (
            <div key={f.title} className={`lp-card ${f.tone}`}>
              <div className="lp-icon"><Icon d={f.d} /></div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="lp-how">
        <div className="inner">
          <h2 className="lp-h2">Three steps. That&apos;s it.</h2>
          <div className="lp-steps">
            {STEPS.map((s) => (
              <div key={s.n} className="lp-step">
                <div className="lp-badge" style={{ background: s.color, color: "#0a1a12" }}>{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-block">
        <div className="lp-block-art" aria-hidden="true">
          <div className="lp-lock-phone">
            <div className="lp-lock-icon"><Bolt size={48} /></div>
            <div className="small">Instagram is blocked</div>
            <div className="title">Back to work.</div>
            <div className="time">18:42</div>
            <div className="btn">Keep focusing</div>
          </div>
        </div>
        <div className="lp-block-copy">
          <span className="lp-nope">Nice try.</span>
          <h2 className="lp-h2 tight">Open a blocked app and FocusX sends you back.</h2>
          <p>No guilt trips, no long lectures. A friendly screen shows how much time is left and brings you straight back to your session.</p>
        </div>
      </section>

      <section className="lp-privacy">
        <div className="band">
          <svg width="72" height="72" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#8ff0b4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 3v6c0 4.5-3.3 8-8 9-4.7-1-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></svg>
          <div className="copy">
            <h2>Your phone, your privacy.</h2>
            <p>The Accessibility permission is used only to block the apps you pick during a session. FocusX never reads your messages, passwords or what you type. Read the <Link href="/privacy" style={{ color: "#c8f560" }}>privacy policy</Link>.</p>
          </div>
        </div>
      </section>

      <section id="exams" className="lp-exams">
        <h2 className="lp-h2">Built for <span>JEE, NEET, UPSC, Boards</span> and college students.</h2>
        <p className="lp-exams-lead">
          Whatever you are preparing for, the problem is the same: the phone. FocusX is a study app and app blocker that keeps Instagram, YouTube Shorts, games and chats out of your way,
          so every hour you plan to study is an hour you actually study.
        </p>
        <div className="lp-exam-grid">
          {EXAMS.map((e) => (
            <article key={e.title} className="lp-exam">
              <h3>{e.title}</h3>
              <p>{e.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="pricing" className="lp-pricing">
        <h2 className="lp-h2">Pick a plan. <span>Try it free.</span></h2>
        <div className="lp-plans">
          <div className="lp-plan">
            <div className="lp-plan-head"><b>Student</b><span className="lp-free">3 days free</span></div>
            <div className="lp-price"><b>₹{price.student}</b> <span>/ month</span></div>
            {["Block any app, Shorts & Reels", "Focus timer + Pomodoro", "AI study buddy", "Full screen-time reports", "Planner with reminders"].map((t) => (
              <div key={t} className="lp-perk"><Tick />{t}</div>
            ))}
            <a href={PLAY_URL} className="lp-plan-cta">Start free trial</a>
            <small>Cancel any time in the app.</small>
          </div>
          <div className="lp-plan hot">
            <div className="lp-plan-head"><b>Parent</b><span className="lp-free">3 days free</span></div>
            <div className="lp-price"><b>₹{price.parent}</b> <span>/ month</span></div>
            {["Everything in Student", "Add up to 3 children", "Pause and monitor each child", "Child cannot uninstall without your code", "Children use your plan at no extra cost"].map((t) => (
              <div key={t} className="lp-perk"><Tick />{t}</div>
            ))}
            <a href={PLAY_URL} className="lp-plan-cta">Start free trial</a>
            <small>Cancel any time in the app.</small>
          </div>
        </div>
      </section>

      <section id="guides" className="lp-exams">
        <h2 className="lp-h2">Study <span>guides</span> for students.</h2>
        <p className="lp-exams-lead">Practical reads on blocking Reels and Shorts, Pomodoro timers, planners and staying focused for JEE, NEET, UPSC and board exams.</p>
        <div className="lp-exam-grid">
          {GUIDES.slice(0, 6).map((g) => (
            <Link key={g.slug} href={`/guides/${g.slug}`} className="lp-exam" style={{ textDecoration: "none", color: "inherit" }}>
              <h3>{g.h1}</h3>
              <p>{g.description}</p>
            </Link>
          ))}
        </div>
        <p style={{ marginTop: 20 }}><Link href="/guides" style={{ color: "#c8f560", fontWeight: 700 }}>See all study guides →</Link></p>
      </section>

      <section id="faq" className="lp-faq">
        <h2 className="lp-h2">Questions, answered.</h2>
        <div className="lp-faq-list">
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}<span aria-hidden="true">+</span></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="lp-final">
        <div className="band">
          <h2>Your next 2 hours are yours.</h2>
          <a href={PLAY_URL}><PlayArrow color="#c8f560" size={24} />Get FocusX</a>
        </div>
      </section>

      <SiteFooter playUrl={PLAY_URL} />
    </div>
  );
}
