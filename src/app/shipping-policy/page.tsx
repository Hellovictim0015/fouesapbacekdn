import { Contact, LegalPage, legalMetadata } from "../legal/Legal";

export const dynamic = "force-dynamic"; // reads CONTACT_EMAIL at request time
export const metadata = legalMetadata(
  "Shipping & delivery policy",
  "FocusX is a digital app: nothing is shipped. Your plan starts instantly after you subscribe.",
  "/shipping-policy",
);

export default function ShippingPolicy() {
  return (
    <LegalPage title="Shipping & delivery policy">
      <p>FocusX is a digital service. There is nothing to ship, no delivery charge and no delivery address.</p>

      <h2>How you receive FocusX</h2>
      <ul>
        <li>Install the app free from Google Play on any Android phone (Android 8.0 or newer).</li>
        <li>Your plan (trial or paid) is <strong>activated instantly</strong> when Razorpay confirms your subscription. There is no waiting period.</li>
        <li>Everything is delivered inside the app and to your signed-in account. We send no physical goods.</li>
      </ul>

      <h2>If your plan does not start</h2>
      <p>
        Close and reopen the app once, with internet on. If the plan still does not show within an hour of a successful payment, write to <Contact /> with your mobile number and the Razorpay
        payment id and we will fix it or refund you (see the <a href="/refund-policy">cancellation and refund policy</a>).
      </p>

      <h2>Where it works</h2>
      <p>FocusX is made for students in India and is billed in Indian rupees (INR).</p>
    </LegalPage>
  );
}
