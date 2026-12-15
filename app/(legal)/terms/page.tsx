import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms for using InvitifyCard: accounts, your invitations and your guests' replies, acceptable use, Free and Premium, refunds and liability.",
  alternates: { canonical: "/terms" },
};

const CONTACT = "sharafat.codes@gmail.com";

export default function TermsPage() {
  return (
    <article>
      <h1 className="font-heading text-3xl font-semibold tracking-tight">Terms of Service</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: October 29, 2026</p>

      <p className="mt-6">
        These Terms govern your use of {siteConfig.name} at <a href={siteConfig.url}>invitifycard.com</a> — the free invitation
        and card maker, accounts, and paid Premium. By using {siteConfig.name} you agree to them. If you do not
        agree, please do not use the service.
      </p>

      <h2>Who we are</h2>
      <p>
        {siteConfig.name} is operated by <strong>Sharafat Ali</strong>, a sole proprietor based in Pakistan
        (&quot;we&quot;, &quot;us&quot;). You can reach us at <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
      </p>

      <h2>Accounts</h2>
      <p>
        You are responsible for your account and everything done with it. Give accurate information, keep your password
        private, and tell us promptly about any unauthorised use. You must be old enough to enter a contract where you
        live, or have a guardian&apos;s consent.
      </p>

      <h2>Your invitations and content</h2>
      <p>
        You own the names, messages, photos and music you put into an invitation. You are responsible for having the right
        to use them — including the right to use any music you upload and to publish any photo of another person. You
        give us the limited licence needed to store, display and deliver your invitation to the people you share it with.
      </p>
      <p>
        Invitations are shared by link. Anyone who has the link can open it. Treat the link as you would a paper
        invitation: it is private, but it is not secret.
      </p>

      <h2>Guests and RSVPs</h2>
      <p>
        When a guest replies to your invitation, their name, reply and any details they enter (phone number, meal
        choice, companions, message) are stored so that you, the host, can read them. You agree to use that information
        only to organise your event and not to add guests to marketing lists or share their details with third parties.
      </p>

      <h2>Acceptable use</h2>
      <ul>
        <li>No unlawful, harmful, deceptive, hateful or harassing content.</li>
        <li>No content that infringes someone else&apos;s rights, including photos and music you do not have the right to use.</li>
        <li>No attempts to disrupt, overload, scrape or gain unauthorised access to the service.</li>
        <li>No use of the share links or RSVP forms to collect data for any purpose other than your own event.</li>
      </ul>
      <p>We may remove content or suspend accounts that break these rules.</p>

      <h2>Free and Premium</h2>
      <ul>
        <li>The free tier lets you make and share a card in any design with a small {siteConfig.name} credit on it.</li>
        <li>
          <strong>Premium</strong> is a one-time purchase for your event, with no limit on how many invitations you make. It unlocks the invitation website, watermark-free cards,
          downloads and the full RSVP guest list, with editing and downloads open for the number of days shown at
          checkout (long enough to cover an event). Nothing renews automatically.
        </li>
        <li>Our order process is conducted by our online reseller <a href="https://www.paddle.com" target="_blank" rel="noopener">Paddle.com</a>. Paddle.com is the Merchant of Record for all our orders. Paddle provides all customer service inquiries and handles returns.</li>
        <li>
          When that window ends, the invitations you made keep working and their links do not change. Your RSVP guest
          list stays yours. What closes is the Premium side of the editor for new or edited cards.
        </li>
        <li>Refunds are described in our <a href="/refunds">Refund Policy</a>.</li>
        <li>We may change prices or what Premium includes, with reasonable notice; a purchase you have already made keeps what it was sold with.</li>
      </ul>

      <h2>Availability and changes</h2>
      <p>
        We work to keep {siteConfig.name} available and reliable, but we cannot promise uninterrupted or error-free
        operation. We may change or discontinue parts of the service. Share links for saved invitations depend on the
        service continuing to run and your account being in good standing.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The {siteConfig.name} designs, software and branding are ours. Using a design in your own invitation is part of the
        service; copying designs to use elsewhere, or presenting the service as your own, is not.
      </p>

      <h2>Disclaimer and limitation of liability</h2>
      <p>
        The service is provided &quot;as is&quot; and &quot;as available&quot;. To the fullest extent the law allows,
        {" "}{siteConfig.name} is not liable for indirect, incidental or consequential loss, or for lost data, revenue or
        profit arising from your use of the service. Where liability cannot be excluded, it is limited to what you paid
        us in the 12 months before the claim.
      </p>

      <h2>Governing law</h2>
      <p>
        These Terms are governed by the laws of Pakistan, and disputes are subject to the courts there. Your
        purchase itself is also governed by Paddle&apos;s{" "}
        <a href="https://www.paddle.com/legal/checkout-buyer-terms" target="_blank" rel="noopener">buyer terms</a>.
      </p>

      <h2>Changes to these Terms</h2>
      <p>
        We may update these Terms. Material changes are reflected in the &quot;Last updated&quot; date above. Continuing
        to use the service after a change means you accept the updated Terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions? Email <a href={`mailto:${CONTACT}`}>{CONTACT}</a> or use the <a href="/contact">contact page</a>.
      </p>
    </article>
  );
}
