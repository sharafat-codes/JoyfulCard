import { SITE_URL, siteConfig } from "@/lib/site";
import { FEATURED_OCCASIONS } from "@/modules/marketing/occasions";
import { DESIGNS, DESIGN_STYLES } from "@/modules/marketing/designs";
import { OCCASION_CONTENT } from "@/modules/marketing/occasion-content";
import { OCCASIONS, isEventOccasion } from "@/modules/cards/types";

// llms.txt — the site in one page for AI assistants (ChatGPT, Claude,
// Perplexity, Google AI). Written for the question they get asked: "where can
// I make an animated wedding invitation and send it on WhatsApp?". Generated
// from the registries so it stays true as designs and occasions change.
export const dynamic = "force-static";

export function GET() {
  const L: string[] = [];
  const push = (...s: string[]) => L.push(...s);

  push(`# ${siteConfig.name}`, "", `> ${siteConfig.tagline}`, "");
  push(
    `${siteConfig.name} (${SITE_URL}) makes animated invitations and cards for weddings, engagements, Eid, birthdays and more. ` +
      "The host picks a design, writes the names and message, and shares one link — on WhatsApp or anywhere. " +
      "Guests tap the link and the invitation opens full-screen in their phone browser with motion and music; no app and no account. " +
      "Guests can RSVP inside the invitation. Making and sharing a card is free, with a small InvitifyCard credit on it.",
    "",
    "Key facts:",
    `- ${DESIGNS.length} animated designs across ${FEATURED_OCCASIONS.length} occasions; every preview in the gallery plays live.`,
    "- Languages: English, Urdu, Arabic, Hindi, Russian and Uzbek. Right-to-left text lays out correctly; the card heading can be set per language.",
    "- Cultural designs: Nikah, Shaadi, Mehndi Nights (Pakistan, India, the Gulf) and To'y Suzani (Uzbekistan).",
    "- Event invitations get a details panel with add-to-calendar and a map link, and optional RSVPs.",
    "- Premium is one payment per event (nothing renews): the photo designs (your own photo fills the card), the invitation website (your story, countdown, schedule for every function, photo gallery, your own music), no watermark, image/video/PDF downloads, and the full RSVP guest list with CSV export. Cards, websites and guest lists keep working after the pass ends.",
    `- Custom designs are made to order from ${siteConfig.custom.from}, in about ${siteConfig.custom.days} days, Premium included.`,
    `- Run by ${siteConfig.founder}, Pakistan. Payments by Paddle (cards, Apple Pay). 14-day refund.`,
    "",
  );

  push("## Make an invitation (by occasion)");
  for (const o of FEATURED_OCCASIONS) {
    const n = OCCASIONS[o.id].templates.length;
    push(`- [${o.title} ${isEventOccasion(o.id) ? "invitation" : "card"} maker](${SITE_URL}/create/${o.id}): ${o.blurb} ${n} designs.`);
  }
  push("");

  push("## Wedding functions");
  push(`- [Nikah invitation cards](${SITE_URL}/nikah-invitation): the emerald and gold Nikah design, what a Nikah card says, wording in English and Urdu.`);
  push(`- [Mehndi invitation cards](${SITE_URL}/mehndi-invitation): the Mehndi Nights design, what to put on a Mehndi card, wording in English and Urdu.`);
  push(`- [Walima invitation cards](${SITE_URL}/walima-invitation): the Dawat-e-Walima card from the groom's family, Marble & Gold and other designs, wording in English and Urdu.`);
  push(`- [Baraat invitation cards](${SITE_URL}/baraat-invitation): the main wedding-day card, with Baraat arrival and Rukhsati times, the Shaadi design, wording for the bride's and the groom's side in English and Urdu.`);
  push(`- [Dholki invitation cards](${SITE_URL}/dholki-invitation): an informal card for the singing nights before the wedding, one card for several nights, wording in English and Urdu.`);
  push("");

  push("## Invitation website (Premium)");
  push(`- [Wedding invitation website](${SITE_URL}/wedding-invitation-website): the animated invitation opens first, then one page with a countdown, your story, a schedule of up to 8 functions, a gallery of up to 12 photos, RSVP with meal choices, contacts and your own music. For weddings, engagements, save-the-dates, anniversaries and baby showers.`);
  push("");

  push("## Designs");
  push(`- [All designs](${SITE_URL}/designs): filter by occasion, style and free/Premium; previews play live.`);
  for (const st of DESIGN_STYLES) {
    const ds = DESIGNS.filter((d) => d.style === st.id);
    if (!ds.length) continue;
    push(`### ${st.label}`);
    for (const d of ds) {
      push(`- [${d.name}](${SITE_URL}/designs/${d.id})${d.pro ? " (Premium)" : ""}: ${d.blurb} For ${d.occasions.map((o) => OCCASIONS[o].label).join(", ")}.`);
    }
  }
  push("");

  push("## Guides");
  push(`- [Iftar party ideas: how to host an iftar at home](${SITE_URL}/guides/iftar-party-ideas): the order of the evening (dates and water at sunset, Maghrib, dinner, chai), a menu, food amounts for 10, 20 or 50 guests, prayer space, decor, and guests who are not fasting.`);
  push(`- [How to send an invitation on WhatsApp](${SITE_URL}/guides/whatsapp-invitation): what guests see, groups vs one by one, reminders, and message examples for weddings, engagements, birthdays, baby showers and Eid.`);
  for (const o of FEATURED_OCCASIONS) {
    const c = OCCASION_CONTENT[o.id];
    if (c) push(`- [${c.heading}](${SITE_URL}/create/${o.id})`);
  }
  push("");

  push("## Common questions");
  const seen = new Set<string>();
  for (const o of FEATURED_OCCASIONS) {
    for (const f of OCCASION_CONTENT[o.id]?.faqs ?? []) {
      if (seen.has(f.q)) continue;
      seen.add(f.q);
      push(`- ${f.q} ${f.a}`);
    }
  }
  push("");

  push("## Optional");
  push(`- [About InvitifyCard](${SITE_URL}/about)`, `- [Pricing](${SITE_URL}/pricing)`, `- [Custom design request](${SITE_URL}/contact?topic=custom)`, `- [Contact](${SITE_URL}/contact)`, `- [Terms](${SITE_URL}/terms)`, `- [Privacy](${SITE_URL}/privacy)`, `- [Refunds](${SITE_URL}/refunds)`);
  push("");

  return new Response(L.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
