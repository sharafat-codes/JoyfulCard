import type { Metadata } from "next";
import Link from "next/link";

import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What InvitifyCard stores about you and your guests, which cookies it uses, how analytics and advertising work on the site, and how to delete your data.",
  alternates: { canonical: "/privacy" },
};

const CONTACT = "sharafat.codes@gmail.com";

export default function PrivacyPage() {
  return (
    <article>
      <h1 className="font-heading text-3xl font-semibold tracking-tight">Privacy Policy</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: December 25, 2026</p>

      <p className="mt-6">
        This policy explains what {siteConfig.name} (&quot;we&quot;, &quot;us&quot;) stores when you make an invitation
        at <a href={siteConfig.url}>invitifycard.com</a>, what we store about the guests who open it, which cookies the
        site uses, and how advertising works here. It is written to be read, so it is short.
      </p>

      <h2>What we store about you</h2>
      <ul>
        <li><strong>Account</strong> — your name and email address. Passwords are kept only as a one-way hash, never in plain text. If you sign in with Google, we receive your name, email and profile picture from Google.</li>
        <li><strong>Your invitations</strong> — the names, message, design choices, event details and settings of every invitation you save, plus the photos and music you upload for an invitation website.</li>
        <li><strong>Opens</strong> — for each saved invitation we count how many times it has been opened and when it was last opened. We do not record who opened it.</li>
        <li><strong>Billing</strong> — payments are handled by Paddle.com, our Merchant of Record, under <a href="https://www.paddle.com/legal/privacy" target="_blank" rel="noopener">Paddle&apos;s privacy policy</a>. Paddle sends us the amount, currency, a transaction reference and what was bought. We never see your card details.</li>
        <li><strong>Email you give us for notifications</strong> — if you ask to be told when a card is opened, we store that email for that purpose. If you also tick the optional box, we may send occasional product updates; every such email has an unsubscribe link.</li>
        <li><strong>Messages to us</strong> — what you write in the contact form, and the email address to reply to.</li>
      </ul>

      <h2>What we store about guests</h2>
      <p>
        A guest who opens an invitation does not need an account and we do not identify them. If a guest replies to an
        RSVP, we store what they typed — their name, whether they are coming, number of guests and, if the host asked for
        them, a phone number, meal choice, companion names and a message. This is shown only to the host of that
        invitation, who is responsible for using it only to organise the event. A guest can ask the host, or us, to
        delete their reply.
      </p>

      <h2>Who can see an invitation</h2>
      <p>
        An invitation is shared by its link. Anyone who has the link can open it, and messaging apps show a preview of
        it (the occasion, the names and the start of your message) when the link is pasted. Invitations are kept out of
        search engines and are never shown with advertising. Treat the link as you would a paper invitation: private, but
        not secret.
      </p>

      <h2>Cards shared without an account</h2>
      <p>
        A basic card can be shared without signing up. Its content can be encoded into the link itself, in which case we
        store nothing. When you share with a short link or turn on RSVPs, we store the card so the link works — you can
        ask us to remove it at any time.
      </p>

      <h2>How we use this information</h2>
      <ul>
        <li>To show your invitation to the people you share it with and to collect their replies for you.</li>
        <li>To run your account, process payments and send account emails (verification, password reset, RSVP notifications, Premium reminders).</li>
        <li>To keep the service secure, to find and fix problems, and to answer you when you ask for help.</li>
        <li>To understand, in aggregate, which occasions and designs people use, so we know what to build next.</li>
      </ul>
      <p>
        We do not sell personal data. Nothing you or your guests write in an invitation or an RSVP is used for
        advertising.
      </p>

      <h2 id="advertising" className="scroll-mt-20">Advertising</h2>
      <p>
        We use Google AdSense to show ads on some public reading pages of this website: the home page, the guides and
        the occasion pages (such as Nikah or Mehndi invitations). Ads are never shown on the invitations your guests
        open, in the invitation editor, on the design pages, in your account, at checkout or on sign-in pages.
      </p>
      <p>
        Google and its advertising partners, which are third-party vendors, use cookies to serve ads based on your
        previous visits to this website and other websites. Google&apos;s use of advertising cookies enables it and its
        partners to serve ads to you based on those visits. You can read{" "}
        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">how Google uses
        information from sites that use its services</a>.
      </p>
      <p>You can turn off personalised advertising at any time:</p>
      <ul>
        <li>For Google: <a href="https://myadcenter.google.com/" target="_blank" rel="noopener">My Ad Center</a> (Google&apos;s ad settings).</li>
        <li>For other vendors: <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a>, or in Europe <a href="https://www.youronlinechoices.eu/" target="_blank" rel="noopener">youronlinechoices.eu</a>.</li>
      </ul>
      <p>
        If you are in the European Economic Area, the United Kingdom or Switzerland, we ask for your consent before
        advertising cookies are used, through Google&apos;s consent tool. You can change your choice at any time with{" "}
        <strong>Privacy &amp; cookie settings</strong> at the bottom of every page.
      </p>
      <p>
        Some planning pages link to products and the wedding registry on Amazon. As an Amazon Associate we earn from
        qualifying purchases made after following those links, at no cost to you. These are ordinary links: Amazon
        only sets its own cookies if you open one, on Amazon&apos;s site, under{" "}
        <a href="https://www.amazon.com/gp/help/customer/display.html?nodeId=GX7NJQ4ZB8MHFRNJ" target="_blank" rel="noopener">Amazon&apos;s privacy notice</a>.
        We never put these links into the invitations your guests receive.
      </p>

      <h2 id="analytics" className="scroll-mt-20">Analytics</h2>
      <p>
        We use <strong>Google Analytics</strong> to count visits and see which pages and links people use, so we know
        what to improve. It records the pages viewed, how you arrived (for example from a search or a shared link),
        approximate country, device and browser type, and clicks and scrolling. It does not receive your name or email.
      </p>
      <p>
        Invitations are kept out of it: on an invitation page Google Analytics only learns that <em>an</em> invitation
        was opened and for which occasion. It never receives the invitation&apos;s link code, the names, message,
        address or phone numbers in it, or its page title. Links that carry a password-reset or unsubscribe token are
        recorded without the token.
      </p>
      <p>
        If you are in the European Economic Area, the United Kingdom or Switzerland, analytics cookies stay off unless
        you accept them in Google&apos;s consent message; until then Google Analytics only receives cookieless,
        anonymous signals. Elsewhere they are on by default. You can block them with{" "}
        <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Google&apos;s opt-out add-on</a>{" "}
        or your browser&apos;s settings.
      </p>

      <h2 id="cookies" className="scroll-mt-20">Cookies and browser storage</h2>
      <ul>
        <li><strong>Sign-in</strong> (strictly necessary) — a cookie that keeps you signed in. Set only when you sign in.</li>
        <li><strong>Preferences on this device</strong> (strictly necessary) — small notes in your browser&apos;s local storage: that you are signed in so pages show the right buttons, an unsaved draft of the invitation you are editing, the light or dark theme, and when you last opened an invitation so one visit is not counted twice. They never leave your device.</li>
        <li><strong>Checkout</strong> — Paddle sets its own cookies when you open the payment window.</li>
        <li><strong>Advertising</strong> — on pages that show ads, Google and its partners may set cookies as described above, subject to your consent where the law requires it.</li>
        <li><strong>Analytics</strong> — Google Analytics cookies (named <code>_ga</code> and <code>_ga_…</code>) that tell visits apart, as described under Analytics.</li>
      </ul>
      <p>We use no other analytics or tracking tools. If we add one, this policy will say so first.</p>

      <h2>Service providers</h2>
      <ul>
        <li><strong>Hostinger</strong> — application hosting, database and file storage for uploaded photos and music.</li>
        <li><strong>Paddle.com</strong> — our Merchant of Record: processes payments, issues receipts and handles refunds.</li>
        <li><strong>Resend</strong> — delivery of transactional email.</li>
        <li><strong>Google</strong> — optional Google sign-in, advertising through AdSense, and Google Analytics, as described above.</li>
      </ul>
      <p>Each provider processes data only as needed to deliver its service, under its own terms and security commitments.</p>

      <h2>Retention and deletion</h2>
      <p>
        We keep your account and saved invitations while your account exists. You can delete any invitation from your
        dashboard — this also deletes its RSVP replies and the photos and music uploaded for it, and stops its link
        working. To delete your whole account, email us; everything above is deleted with it. Some payment records may be
        kept where accounting or legal rules require it.
      </p>
      <p>
        We may look at an account or an invitation when you ask us for help, or to investigate abuse of the service. We
        do not look otherwise.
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
        data, to object to certain processing, and to withdraw consent you have given. Email us and we will respond within
        a reasonable time.
      </p>

      <h2>Changes</h2>
      <p>We may update this policy. Material changes are reflected in the date above.</p>

      <h2>Contact</h2>
      <p>
        <a href={`mailto:${CONTACT}`}>{CONTACT}</a> · <Link href="/contact">contact page</Link>
      </p>
    </article>
  );
}
