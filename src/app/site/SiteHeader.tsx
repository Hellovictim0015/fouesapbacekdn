"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Bolt } from "./parts";

const LINKS = [
  { href: "/#features", label: "Features" },
  { href: "/#how", label: "How it works" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
  { href: "/guides", label: "Guides" },
  { href: "/contact", label: "Contact" },
];

/** Top bar for every public page. Wide screens: links in a row. Phones: a menu button that opens the links as a panel. */
export function SiteHeader({ playUrl }: { playUrl: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`lp-header-wrap${open ? " open" : ""}`}>
      <div className="lp-header">
        <Link href="/" className="lp-brand" onClick={close}>
          <span className="lp-logo"><Bolt /></span>
          <span className="lp-brand-name">Focus<span style={{ color: "#c8f560" }}>X</span></span>
        </Link>

        <button
          type="button"
          className="lp-menu-btn"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true" className="lp-burger"><i /><i /><i /></span>
        </button>

        <nav id="site-nav" className="lp-nav" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={close}>{l.label}</Link>
          ))}
          <a href={playUrl} className="lp-cta-sm" onClick={close}>Get the app</a>
        </nav>
      </div>
    </header>
  );
}
