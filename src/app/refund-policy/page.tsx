import { Contact, LegalPage, legalMetadata } from "../legal/Legal";

export const dynamic = "force-dynamic"; // reads CONTACT_EMAIL at request time
export const metadata = legalMetadata(
  "Cancellation & refund policy",
  "How to cancel your FocusX subscription, when you get a refund, and how long it takes.",
  "/refund-policy",
);

export default function RefundPolicy() {
  return (
    <LegalPage title="Cancellation & refund policy">
      <p>
        This policy explains how to cancel a FocusX subscription and when money is returned. FocusX is run by TechByteX and managed by Chandan Bhardwaj. All payments are taken by
        Razorpay in Indian rupees (INR).
      </p>

      <h2>Free trial</h2>
      <p>
        New subscribers get a <strong>3-day free trial</strong>. You are not charged during the trial. If you cancel before the trial ends, you are never charged. If you do not cancel,
        the first monthly charge is taken when the trial ends.
      </p>

      <h2>How to cancel</h2>
      <ol>
        <li>Open FocusX and go to <strong>Me</strong> (Profile).</li>
        <li>Tap <strong>Manage plan</strong>, then <strong>Cancel renewal</strong>, and confirm.</li>
      </ol>
      <p>
        Cancelling stops all future charges. You keep full access until the end of the period you already paid for. You can also cancel by writing to us from the mobile number of your
        account (see <a href="/contact">Contact us</a>). Deleting your account also cancels the subscription straight away.
      </p>

      <h2>Refunds</h2>
      <p>FocusX is a digital service and access starts as soon as you subscribe, so a charge for a period you have already used is not refunded. We <strong>do</strong> refund in full when:</p>
      <ul>
        <li>you were charged <strong>twice</strong> for the same period;</li>
        <li>you were charged <strong>after you cancelled</strong>, before your renewal date;</li>
        <li>you paid but your plan <strong>was not activated</strong> and we could not fix it within 48 hours; or</li>
        <li>the charge was otherwise made in error.</li>
      </ul>
      <p>
        Ask within <strong>7 days</strong> of the charge. Write to <Contact /> with the mobile number of your account and the Razorpay payment id (it starts with <em>pay_</em>; you can see it in your
        Razorpay receipt or bank message). We reply within 2 working days.
      </p>

      <h2>How long a refund takes</h2>
      <p>
        Once we approve a refund it is sent back to the <strong>same payment method</strong> (UPI, card or net banking) through Razorpay. It normally reaches your account in
        <strong> 5 to 7 working days</strong>, depending on your bank. We cannot speed up your bank’s part of the process.
      </p>

      <h2>Parent plan</h2>
      <p>
        On the Parent plan, removing or pausing a child does not change the price and is not a reason for a refund. Children never pay: they use the parent’s plan.
      </p>

      <h2>Price changes</h2>
      <p>The price you accept when you subscribe is the price you are charged. If we change prices, people who already subscribed keep their old price until they cancel.</p>

      <h2>Questions</h2>
      <p>Write to <Contact /> or see <a href="/contact">Contact us</a>.</p>
    </LegalPage>
  );
}
