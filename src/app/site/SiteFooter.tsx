import Link from "next/link";
import { Bolt, PlayArrow } from "./parts";
import { COMPANY, OWNER, TECHBYTEX_URL, contactDetails } from "./config";

/** Footer for every public page: product, policies (all the ones Razorpay asks for), company, and the credit line. */
export function SiteFooter({ playUrl }: { playUrl: string }) {
  const { email } = contactDetails();
  return (
    <footer className="lp-footer">
      <div className="inner">
        <div className="cols">
          <div className="about">
            <Link href="/" className="lp-brand">
              <span className="lp-logo sm"><Bolt size={20} /></span>
              <span className="lp-brand-name" style={{ fontSize: 20 }}>Focus<span style={{ color: "#c8f560" }}>X</span></span>
            </Link>
            <p>The study focus app for students who are done losing hours to the scroll.</p>
            <a href={playUrl} className="lp-footer-play"><PlayArrow size={18} />Google Play</a>
          </div>
          <nav aria-label="Product">
            <div>PRODUCT</div>
            <Link href="/#features">Features</Link>
            <Link href="/#how">How it works</Link>
            <Link href="/#pricing">Pricing</Link>
            <Link href="/#faq">FAQ</Link>
            <Link href="/guides">Study guides</Link>
          </nav>
          <nav aria-label="Policies">
            <div>POLICIES</div>
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms &amp; conditions</Link>
            <Link href="/refund-policy">Cancellation &amp; refund</Link>
            <Link href="/shipping-policy">Shipping &amp; delivery</Link>
            <Link href="/delete-account">Delete account</Link>
          </nav>
          <nav aria-label="Company">
            <div>COMPANY</div>
            <Link href="/contact">Contact us</Link>
            <Link href="/site-map">Sitemap</Link>
            {email && <a href={`mailto:${email}`}>{email}</a>}
            <span className="lp-managed">Managed by {OWNER}</span>
          </nav>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} FocusX. All rights reserved.</span>
          <span>
            Design &amp; Develop by{" "}
            <a href={TECHBYTEX_URL} target="_blank" rel="noopener" className="lp-credit">{COMPANY}</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
