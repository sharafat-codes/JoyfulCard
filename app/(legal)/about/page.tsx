import type { Metadata } from "next";
import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { SITE_URL, siteConfig } from "@/lib/site";
import { PASS_PRICE } from "@/lib/pro-pass";
import { DESIGNS } from "@/modules/marketing/designs";
import { FEATURED_OCCASIONS } from "@/modules/marketing/occasions";
import { CARD_LANGS } from "@/modules/cards/i18n";

export const metadata: Metadata = {
  // Absolute: the layout's " · InvitifyCard" suffix would repeat the name.
  title: { absolute: "About InvitifyCard — Who Makes It and Why" },
  description:
    "Who makes InvitifyCard, why its invitations are built for the phone and WhatsApp, how the designs are made, and how guests' information is treated.",
  alternates: { canonical: "/about" },
};

const CONTACT = "sharafat.codes@gmail.com";
const NUMBER_WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

export default function AboutPage() {
  // English names for the card languages other than English (lib labels are in their own script).
  const languages = ["Urdu", "Arabic", "Hindi", "Russian", "Uzbek"].slice(0, CARD_LANGS.length - 1);
  const premiumCount = DESIGNS.filter((d) => d.pro).length;
  return (
    <article>
      <h1 className="font-heading text-3xl font-semibold tracking-tight">About {siteConfig.name}</h1>

      <p className="mt-6">
        {siteConfig.name} makes animated invitations and cards that are meant to be opened on a phone. You choose a
        design, write the names and your message, and share one link — on WhatsApp or anywhere else. Your guests tap it
        and the invitation opens full-screen with motion and music, with the date, the venue, a map and an RSVP form
        inside it. Guests need no app and no account.
      </p>

      <h2>Who makes it</h2>
      <p>
        {siteConfig.name} is made and run by {siteConfig.founder}, a software developer in Pakistan, as a sole
        proprietorship (<a href={siteConfig.social.linkedin} target="_blank" rel="noopener">LinkedIn</a>). The invitation
        engine started as the card maker on <a href="https://ohotool.com" target="_blank" rel="noopener">OhoTool</a>,{" "}
        {siteConfig.founder.split(" ")[0]}&apos;s free online tools site, and became its own site in 2026. Every message
        sent to {siteConfig.name} is read and answered by {siteConfig.founder.split(" ")[0]}.
      </p>

      <h2>Why it is built for the phone</h2>
      <p>
        Most invitations now arrive in a chat. A photographed paper card loses most of what made it beautiful on a small
        screen, and a PDF has to be downloaded before anyone can read it. An invitation made for the phone opens in one
        tap, fills the screen, and carries everything a guest needs: when, where, a map, a calendar button and a way to
        reply.
      </p>
      <p>
        Many of the people who use {siteConfig.name} celebrate in more than one language, so names and messages can be
        written in {languages.join(", ")} or English, right-to-left text included, and the heading on the card can be
        set in each of those languages. There are designs for Nikah, Shaadi and Mehndi, and an Uzbek suzani design, next
        to the classic, modern and playful ones.
      </p>

      <h2>How the designs are made</h2>
      <p>
        Each design is drawn and animated by hand in code — that is why it moves rather than playing a video. There are{" "}
        {DESIGNS.length} designs across {FEATURED_OCCASIONS.length} occasions, and every preview in the{" "}
        <Link href="/designs">design gallery</Link> is the real invitation playing. Some started as a request: Blush
        Garden was built from one guest&apos;s brief. If none of them is right for your event, a{" "}
        <Link href="/contact?topic=custom">custom design</Link> starts from {siteConfig.custom.from} and takes about{" "}
        {siteConfig.custom.days} days.
      </p>

      <h2>What is free and what is not</h2>
      <p>
        Making and sharing an invitation is free in every design except the {NUMBER_WORDS[premiumCount] ?? premiumCount} photo designs, with event details, a map
        and RSVPs included and a small {siteConfig.name} credit on the card. Premium is one payment per event
        {PASS_PRICE ? ` (${PASS_PRICE})` : ""} that never renews: it removes the credit and adds the photo designs, the
        invitation website (your story, a countdown, the schedule for every function, a photo gallery and your own music),
        downloads and the full guest list. The details are on the <Link href="/pricing">Premium page</Link>.
      </p>

      <h2>How your guests&apos; information is treated</h2>
      <ul>
        <li>Invitations are shared by link and kept out of search engines.</li>
        <li>Invitations never show advertising; ads appear only on some public pages of this website.</li>
        <li>RSVP replies are shown only to the host of that invitation.</li>
        <li>Deleting an invitation deletes its replies and the photos and music uploaded for it.</li>
      </ul>
      <p>
        The <Link href="/privacy">privacy policy</Link> has the full detail, and the <Link href="/terms">terms</Link> say
        what hosts may and may not do with the service.
      </p>

      <h2>Contact</h2>
      <p>
        Questions, problems or ideas: use the <Link href="/contact">contact page</Link> or email{" "}
        <a href={`mailto:${CONTACT}`}>{CONTACT}</a>. Write in any language.
      </p>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "@id": `${SITE_URL}/about`,
          url: `${SITE_URL}/about`,
          name: `About ${siteConfig.name}`,
          inLanguage: "en",
          isPartOf: { "@id": `${SITE_URL}/#site` },
          about: { "@id": `${SITE_URL}/#org` },
        }}
      />
    </article>
  );
}
