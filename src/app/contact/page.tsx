import Link from "next/link";
import { LegalPage, legalMetadata } from "../legal/Legal";
import { COMPANY, OWNER, TECHBYTEX_URL, contactDetails } from "../site/config";

export const dynamic = "force-dynamic"; // reads the contact details at request time
export const metadata = legalMetadata(
  "Contact us",
  "Contact FocusX: support, payment and refund help, and account questions. Managed by Chandan Bhardwaj.",
  "/contact",
);

export default function ContactPage() {
  const { email, phone, address } = contactDetails();
  return (
    <LegalPage title="Contact us">
      <p>
        FocusX is managed by <strong>{OWNER}</strong>, and designed and developed by{" "}
        <a href={TECHBYTEX_URL} target="_blank" rel="noopener">{COMPANY}</a>. Write to us about anything: how the app works, a payment, a refund, or your account.
      </p>

      <div className="contact-cards">
        <div className="contact-card">
          <small>Managed by</small>
          <b>{OWNER}</b>
          <span>{COMPANY}</span>
        </div>
        <div className="contact-card">
          <small>Email</small>
          {email ? <a href={`mailto:${email}`}>{email}</a> : <b>[set CONTACT_EMAIL on the server]</b>}
          <span>We reply within 2 working days.</span>
        </div>
        {phone && (
          <div className="contact-card">
            <small>Phone</small>
            <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>
            <span>Monday to Saturday, 10 am to 6 pm IST.</span>
          </div>
        )}
        {address && (
          <div className="contact-card">
            <small>Address</small>
            <b>{address}</b>
          </div>
        )}
      </div>

      <h2>For payment or refund help</h2>
      <p>
        Include the mobile number you signed in with and the Razorpay payment id (it starts with <em>pay_</em>). See the{" "}
        <Link href="/refund-policy">cancellation and refund policy</Link>.
      </p>

      <h2>More</h2>
      <ul>
        <li><Link href="/privacy">Privacy policy</Link></li>
        <li><Link href="/terms">Terms &amp; conditions</Link></li>
        <li><Link href="/shipping-policy">Shipping &amp; delivery policy</Link></li>
        <li><Link href="/delete-account">Delete your account</Link></li>
      </ul>
    </LegalPage>
  );
}
