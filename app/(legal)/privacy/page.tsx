import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What Invitify stores about you and your guests, and why.",
  alternates: { canonical: "/privacy" },
};

const CONTACT = "sharafat.codes@gmail.com";

export default function PrivacyPage() {
  return (
    <article>
      <h1 className="font-heading text-3xl font-semibold tracking-tight">Privacy Policy</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: October 29, 2026</p>

      <p className="mt-6">
        This policy explains what {siteConfig.name} (&quot;we&quot;, &quot;us&quot;) stores when you make an invitation
        at <a href={siteConfig.url}>invitifycard.com</a>, what we store about the guests who open it, and what we do with
        it. It is written to be read, so it is short.
      </p>

      <h2>What we store about you</h2>
      <ul>
        <li><strong>Account</strong> — your name and email address. Passwords are kept only as a one-way hash, never in plain text. If you sign in with Google, we receive your name, email and profile picture from Google.</li>
        <li><strong>Your invitations</strong> — the names, message, design choices, event details and settings of every invitation you save, plus the photos and music you upload for an invitation website.</li>
        <li><strong>Opens</strong> — for each saved invitation we count how many times it has been opened and when it was last opened. We do not record who opened it.</li>
        <li><strong>Billing</strong> — payments are handled by Paddle.com, our Merchant of Record, under <a href="https://www.paddle.com/legal/privacy" target="_blank" rel="noopener">Paddle&apos;s privacy policy</a>. Paddle sends us the amount, currency, a transaction reference and what was bought. We never see your card details.</li>
        <li><strong>Email you give us for notifications</strong> — if you ask to be told when a card is opened, we store that email for that purpose. If you also tick the optional box, we may send occasional product updates; every such email has an unsubscribe link.</li>
      </ul>

      <h2>What we store about guests</h2>
      <p>
        A guest who opens an invitation does not need an account and we do not identify them. If a guest replies to an
        RSVP, we store what they typed — their name, whether they are coming, number of guests and, if the host asked for
        them, a phone number, meal choice, companion names and a message. This is shown only to the host of that
        invitation, who is responsible for using it only to organise the event. A guest can ask the host, or us, to
        delete their reply.
      </p>

      <h2>Cards shared without an account</h2>
      <p>
        A basic card can be shared without signing up. Its content is encoded into the link itself. When you choose a
        short link or RSVPs, we store the card so the link works — you can ask us to remove it at any time.
      </p>

      <h2>How we use this information</h2>
      <ul>
        <li>To show your invitation to the people you share it with and to collect their replies for you.</li>
        <li>To run your account, process payments and send account emails (verification, password reset, RSVP notifications, Premium reminders).</li>
        <li>To keep the service secure and to find and fix problems.</li>
        <li>To understand, in aggregate, which occasions and designs people use, so we know what to build next.</li>
      </ul>
      <p>We do not sell personal data, and we do not show advertising.</p>

      <h2>Cookies</h2>
      <p>
        We set a strictly necessary cookie to keep you signed in, and store a small note in your browser remembering
        that you were signed in so pages load correctly. We do not set cross-site tracking cookies. If we add
        aggregate analytics in future, this policy will say so.
      </p>

      <h2>Service providers</h2>
      <ul>
        <li><strong>Hostinger</strong> — application hosting, database and file storage for uploaded photos and music.</li>
        <li><strong>Paddle.com</strong> — our Merchant of Record: processes payments, issues receipts and handles refunds.</li>
        <li><strong>Resend</strong> — delivery of transactional email.</li>
        <li><strong>Google</strong> — optional Google sign-in.</li>
      </ul>
      <p>Each provider processes data only as needed to deliver its service, under its own terms and security commitments.</p>

      <h2>Retention and deletion</h2>
      <p>
        We keep your account and saved invitations while your account exists. You can delete any invitation from your
        dashboard — this also deletes its RSVP replies and stops its link working. To delete your whole account, email
        us. Some payment records may be kept where accounting or legal rules require it.
      </p>

      <h2>International transfers</h2>
      <p>Our providers may store data outside your country. Where that happens we rely on their safeguards for lawful international transfers.</p>

      <h2>Security</h2>
      <p>Connections are encrypted (HTTPS), passwords are hashed, and access to data is restricted. No system is perfectly secure, but we take care with yours and act promptly on any issue we find.</p>

      <h2>Children</h2>
      <p>{siteConfig.name} is not directed at children under 13 and we do not knowingly collect their data. If you believe a child has given us information, contact us and we will remove it.</p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, you may have the right to access, correct, export, restrict or delete your personal
        data, and to object to certain processing. Email us and we will respond within a reasonable time.
      </p>

      <h2>Changes</h2>
      <p>We may update this policy. Material changes are reflected in the date above.</p>

      <h2>Contact</h2>
      <p>
        <a href={`mailto:${CONTACT}`}>{CONTACT}</a> · <a href="/contact">contact page</a>
      </p>
    </article>
  );
}
