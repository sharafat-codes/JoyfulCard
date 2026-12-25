import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { SiteHeader } from "@/modules/marketing/components/site-header";
import { SiteFooter } from "@/modules/marketing/components/site-footer";
import { GuideByline } from "@/modules/marketing/components/guide-byline";
import { PreviewImg } from "@/modules/cards/components/preview-img";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { SITE_URL, siteConfig } from "@/lib/site";
import { ogImageUrl } from "@/lib/og";

/**
 * Hosting an iftar at home — for "iftar party ideas" (Ahrefs KD 0 in the US
 * and UK, Dec 2026; the results are Pinterest pins and recipe blogs). The
 * /create/iftar page already covers what the invitation says and the iftar
 * time, so this page is about the evening itself and links there for the card.
 * The quantity table comes from the OhoTool party food calculator's own
 * numbers (buffet, 10% extra, 3 hours, average appetite) for the menu listed.
 */

const SLUG = "/guides/iftar-party-ideas";
const PUBLISHED = "2026-12-25";
const TITLE = "Iftar Party Ideas: Menu, Timing and How Much Food to Make";
const DESCRIPTION =
  "Host an iftar at home without the last-minute rush: how the evening runs, a menu that works, food amounts for 10, 20 or 50 guests, a place to pray, and decor ideas.";

const FOOD_CALCULATOR = "https://ohotool.com/tools/party-food-calculator";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: SLUG },
  openGraph: {
    type: "article",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: ogImageUrl({ eyebrow: "Guide", title: "Hosting an iftar at home", subtitle: "Menu, timing and how much food." }), width: 1200, height: 630 }],
  },
};

const STEPS = [
  {
    t: "Guests arrive 15 to 20 minutes before sunset",
    b: "Give the exact Maghrib time for that day, not a round number. Sunset moves a minute or two each day in Ramadan, and nobody wants to open their fast in the car.",
  },
  {
    t: "Open the fast at sunset",
    b: "Dates and water on the table before the call to prayer, with a cold drink. Following the Prophet's practice, most people open with a date or a sip of water, then have a few light bites.",
  },
  {
    t: "Pray Maghrib",
    b: "Most guests will want to pray soon after opening the fast, so keep the first round light and have the prayer space ready (more on that below).",
  },
  {
    t: "Serve dinner",
    b: "The main meal comes after the prayer, when people are ready to sit and eat properly. This is the course to keep warm while everyone prays.",
  },
  {
    t: "Chai and dessert",
    b: "Tea, kheer or fruit while people talk. This is the part of the evening guests remember.",
  },
  {
    t: "Isha and Taraweeh",
    b: "Isha comes roughly an hour and a half after Maghrib, more in some places and seasons. Some guests will leave for Taraweeh at the mosque; plan the meal so nobody has to rush out mid-plate.",
  },
];

const MENU: { course: string; note: string; items: string[] }[] = [
  {
    course: "Opening the fast",
    note: "On the table before sunset, so it is there the moment the fast ends.",
    items: ["Dates, in a bowl on every table", "Water, plenty of it", "Rooh Afza, lemonade or a milk sherbet", "Fruit chaat"],
  },
  {
    course: "The iftari table",
    note: "Small, fried and savoury: what people reach for after a long day.",
    items: ["Samosas and pakoras", "Chana chaat or dahi baray", "Spring rolls or kebab rolls", "Lentil soup, if your family opens with shorba"],
  },
  {
    course: "Dinner, after Maghrib",
    note: "One rice dish and one curry is plenty when the iftari table was generous.",
    items: ["Biryani or pulao", "Qorma, karahi or a curry", "Naan or roti", "Raita and a green salad"],
  },
  {
    course: "Dessert and chai",
    note: "Something cold or sweet, and tea for the long talk afterwards.",
    items: ["Kheer or firni, chilled", "Fresh fruit", "Chai, or Arabic coffee"],
  },
];

/** From the OhoTool party food calculator: buffet, 10% extra, average appetite, 3 hours. */
const AMOUNTS: { food: string; n10: string; n20: string; n50: string }[] = [
  { food: "Samosas or pakoras", n10: "22", n20: "44", n50: "110" },
  { food: "Biryani rice, uncooked basmati", n10: "850 g", n20: "1.7 kg", n50: "4.2 kg" },
  { food: "Biryani meat, raw, bone-in", n10: "1 kg", n20: "2 kg", n50: "5 kg" },
  { food: "Qorma or karahi, raw meat, bone-in", n10: "1.4 kg", n20: "2.7 kg", n50: "6.6 kg" },
  { food: "Naan or roti", n10: "17", n20: "33", n50: "83" },
  { food: "Raita", n10: "700 g", n20: "1.4 kg", n50: "3.3 kg" },
  { food: "Green salad", n10: "900 g", n20: "1.8 kg", n50: "4.4 kg" },
  { food: "Kheer", n10: "700 g", n20: "1.4 kg", n50: "3.3 kg" },
  { food: "Fruit", n10: "800 g", n20: "1.6 kg", n50: "4 kg" },
  { food: "Drinks and water", n10: "11 L", n20: "22 L", n50: "55 L" },
];

const AHEAD = [
  { when: "Two or three days before", what: "Buy the dry goods and drinks. Make and freeze samosas, or buy frozen ones. Marinate the meat the night before." },
  { when: "The day before", what: "Cook the qorma or karahi: curries taste better the next day. Make the kheer and chill it. Chop onions and salad vegetables and keep them cold." },
  { when: "On the day", what: "Cook the biryani in the afternoon and keep it covered in a low oven. Fry the pakoras and samosas in the last 30 minutes so they are hot at sunset." },
  { when: "Half an hour before", what: "Put dates, water and drinks on every table, set out the prayer mats, and switch on the lights." },
];

const FAQS = [
  {
    q: "What time should an iftar party start?",
    a: "Ask guests to arrive 15 to 20 minutes before the Maghrib time for that day in your city. Put the exact time on the invitation, since it changes through Ramadan.",
  },
  {
    q: "What do you serve first at iftar?",
    a: "Dates and water, then something light such as fruit chaat, samosas or pakoras. The main meal usually comes after the Maghrib prayer.",
  },
  {
    q: "How long does an iftar party last?",
    a: "About two to three hours: from shortly before sunset, through Maghrib and dinner, to chai. Some guests leave for Isha and Taraweeh at the mosque.",
  },
  {
    q: "How much food do I need for an iftar?",
    a: "For 20 adults with biryani, a curry and a few starters, plan on about 1.7 kg of rice, 4.7 kg of raw meat in total, 44 samosas or pakoras and 33 naan. The table above has 10 and 50 guests too.",
  },
  {
    q: "Can I invite friends who are not fasting?",
    a: "Yes, and many hosts do. Tell them when to arrive, that they can eat and drink as they like, and that guests will step away to pray for a few minutes. Most enjoy being asked.",
  },
  {
    q: "How do I keep the food warm while everyone prays?",
    a: "Keep rice and curry covered in an oven at its lowest setting, or in insulated hot pots. Fry starters last, about 30 minutes before sunset.",
  },
];

const h2 = "mt-12 font-heading text-2xl font-semibold tracking-tight";
const p = "mt-3 leading-relaxed text-muted-foreground";
const link = "text-primary underline underline-offset-2";

export default function IftarPartyGuide() {
  const url = `${SITE_URL}${SLUG}`;
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <span className="mx-2">›</span>
          <span className="text-foreground">Iftar party ideas</span>
        </nav>

        <article className="mt-6">
          <h1 className="font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Iftar party ideas: how to host an iftar at home
          </h1>
          <GuideByline updated={PUBLISHED} />
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            An iftar is not a dinner party with an early start. Everything turns on one moment, sunset, and your guests
            arrive hungry and thirsty after a day of fasting, as you may be too. This guide covers how the evening runs, a
            menu that works, how much food to make, and the small things that make guests feel looked after.
          </p>

          <h2 className={h2}>How the evening runs</h2>
          <ol className="mt-5 flex flex-col gap-3">
            {STEPS.map((s, i) => (
              <li key={s.t} className="flex gap-4 rounded-2xl border border-border/70 bg-card p-5">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-bold text-primary">{i + 1}</span>
                <div>
                  <h3 className="font-semibold">{s.t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.b}</p>
                </div>
              </li>
            ))}
          </ol>

          <h2 className={h2}>A menu that works</h2>
          <p className={p}>
            Think of it as four small rounds rather than one big meal. People eat slowly after fasting, and a light start
            followed by dinner after the prayer is easier on everyone than a full plate at sunset.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {MENU.map((m) => (
              <section key={m.course} className="rounded-2xl border border-border/70 bg-card p-5">
                <h3 className="font-heading text-lg font-semibold">{m.course}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{m.note}</p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed">
                  {m.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <p className={p}>
            Families from other kitchens open the fast differently: harira in Morocco, lentil soup and fattoush across the
            Arab world, pide and soup in Turkey. Serve what your guests grew up with; the order of the evening stays the
            same.
          </p>

          <h2 className={h2}>How much food for 10, 20 or 50 guests</h2>
          <p className={p}>
            For the menu above, served as a buffet. These are raw weights to buy, with 10% extra so the last guests still
            have a choice. Count children under twelve as about half an adult.
          </p>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-border/70">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Food<span className="sm:hidden">, for guests</span></th>
                  <th scope="col" className="px-3 py-3 text-right font-semibold">10<span className="hidden sm:inline"> guests</span></th>
                  <th scope="col" className="px-3 py-3 text-right font-semibold">20<span className="hidden sm:inline"> guests</span></th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">50<span className="hidden sm:inline"> guests</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {AMOUNTS.map((a) => (
                  <tr key={a.food}>
                    <th scope="row" className="px-4 py-2.5 font-medium">{a.food}</th>
                    <td className="px-3 py-2.5 text-right tabular-nums whitespace-nowrap">{a.n10}</td>
                    <td className="px-3 py-2.5 text-right tabular-nums whitespace-nowrap">{a.n20}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums whitespace-nowrap">{a.n50}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={p}>
            Dates are not in the table: about three per person is plenty, since most people take one or three. For a
            different menu or guest count, the{" "}
            <a href={FOOD_CALCULATOR} className={link}>party food calculator</a> on OhoTool, a free tools site I also make,
            works it out for any number of guests and gives you a shopping list to share.
          </p>

          <h2 className={h2}>Getting ahead, so you are not frying while fasting</h2>
          <div className="mt-5 flex flex-col gap-3">
            {AHEAD.map((a) => (
              <div key={a.when} className="rounded-2xl border border-border/70 bg-card p-5">
                <h3 className="font-semibold">{a.when}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{a.what}</p>
              </div>
            ))}
          </div>

          <h2 className={h2}>A place to pray</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
            <li>
              <strong className="text-foreground">A clean, quiet room</strong> with the furniture pushed back, and enough
              prayer mats for a few people at a time. Guests usually pray in turns.
            </li>
            <li>
              <strong className="text-foreground">The qibla direction</strong>: a compass app will tell you, and a small
              arrow or a mat already laid out saves everyone asking.
            </li>
            <li>
              <strong className="text-foreground">A place for wudu</strong>: a bathroom with a spare towel and the floor
              kept dry.
            </li>
            <li>
              <strong className="text-foreground">Separate space</strong> for women, if your family or your guests prefer
              it.
            </li>
          </ul>

          <h2 className={h2}>Decor ideas that take an afternoon</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
            <li>String lights or fairy lights along a wall or the garden fence: the cheapest change with the most effect.</li>
            <li>Lanterns on the table, real or paper, with battery tea lights instead of candles if children are around.</li>
            <li>A crescent and star cut from card, or a simple &quot;Ramadan Mubarak&quot; banner.</li>
            <li>Dates in a good bowl on every table: they are the first thing everyone reaches for, so they double as decor.</li>
            <li>For a big family iftar, a dastarkhwan on the floor seats more people than any dining table.</li>
          </ul>

          <h2 className={h2}>Children</h2>
          <p className={p}>
            Give them a job: setting out the dates, handing round water at sunset, or carrying the prayer mats. Younger ones
            can make paper lanterns or a &quot;good deeds jar&quot; before guests arrive. Feed small children who are not
            fasting a little earlier, so they are not hungry and restless by the time the adults eat.
          </p>

          <h2 className={h2}>Guests who are not fasting</h2>
          <p className={p}>
            Many iftars in the UK, the US and Canada include colleagues, neighbours and friends of other faiths, and most
            are glad to be asked. Tell them when to arrive, that they are welcome to eat and drink as they like, and that
            Muslim guests will step away to pray for a few minutes after sunset. Seat them with someone who will explain
            what is happening. Leave alcohol off the table, as you would at any Muslim home.
          </p>

          <h2 className={h2}>Sending the invitation</h2>
          <p className={p}>
            Send it a week ahead, so families can plan around fasting and Taraweeh, and ask guests to reply: an iftar is
            one meal where running out early is hard to fix. Put the exact Maghrib time, the address, whether dinner and
            Taraweeh follow, and whether children are welcome. The{" "}
            <Link href="/create/iftar" className={link}>iftar invitation maker</Link> carries all of that in one link,
            with a map, a calendar button and RSVPs, and the{" "}
            <Link href="/guides/whatsapp-invitation" className={link}>WhatsApp guide</Link> has messages to send with it.
          </p>
          <div className="mt-6 grid max-w-md grid-cols-2 gap-3">
            {[
              { id: "festival", alt: "Iftar invitation in the Festival design: hanging lanterns and a crescent moon on deep green." },
              { id: "stringlights", alt: "Iftar invitation in the String Lights design: warm lights strung above the names." },
            ].map((d) => (
              <Link key={d.id} href={`/create/iftar?template=${d.id}`} className="overflow-hidden rounded-2xl border border-border/70 bg-card">
                <PreviewImg
                  src={`/previews/iftar/${d.id}.jpg`}
                  alt={d.alt}
                  width={540}
                  height={960}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full"
                />
              </Link>
            ))}
          </div>

          <h2 className={h2}>Questions</h2>
          <div className="mt-4 flex flex-col gap-3">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-border/70 bg-card px-5 py-4">
                <summary className="cursor-pointer font-medium marker:content-none">{f.q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-primary/20 bg-primary/5 p-6 text-center sm:p-8">
            <h2 className="font-heading text-2xl font-semibold tracking-tight">Make the iftar invitation</h2>
            <p className="mx-auto mt-2 max-w-md text-muted-foreground">
              Free to make and share, with the iftar time, a map and RSVPs. About five minutes on your phone.
            </p>
            <Button size="lg" className="mt-5" render={<Link href="/create/iftar" />}>
              Create an iftar invitation <ArrowRightIcon className="size-4" />
            </Button>
          </div>
        </article>

        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Article",
                headline: "Iftar party ideas: how to host an iftar at home",
                description: DESCRIPTION,
                url,
                mainEntityOfPage: url,
                image: `${SITE_URL}/previews/iftar/festival.jpg`,
                datePublished: PUBLISHED,
                dateModified: PUBLISHED,
                inLanguage: "en",
                author: { "@type": "Person", name: siteConfig.founder, url: `${SITE_URL}/about`, sameAs: [siteConfig.social.linkedin] },
                publisher: { "@id": `${SITE_URL}/#org` },
              },
              {
                "@type": "BreadcrumbList",
                name: "Breadcrumbs",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
                  { "@type": "ListItem", position: 2, name: "Iftar party ideas", item: url },
                ],
              },
              {
                "@type": "FAQPage",
                mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
              },
            ],
          }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
