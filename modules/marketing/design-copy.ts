import type { TemplateId } from "@/modules/cards/types";

/**
 * What each design page says about its design: a real description of what
 * it looks like and how it moves, who it suits, one practical tip, and one
 * question specific to that design. Written per design, not generated —
 * these pages exist to be read.
 */
export type DesignCopy = {
  intro: string;
  suits: string;
  tip: string;
  faq: { q: string; a: string };
};

export const DESIGN_COPY: Record<TemplateId, DesignCopy> = {
  classic: {
    intro: "A warm violet-to-pink gradient, balloons drifting up from the bottom and a burst of confetti the moment the card opens. The names sit large and bright in the middle. It is the design most people picture when they think of a birthday card, done cleanly.",
    suits: "Birthdays of any age, baby showers and graduation parties where you want colour without fuss.",
    tip: "Add a photo and it appears in a round frame above the name; the balloons move around it.",
    faq: { q: "Can I change the colours of Classic?", a: "Yes. Pick one of the nine colour themes under Design — Sunset, Ocean, Emerald and more — and the gradient, balloons and confetti follow. Premium adds fully custom colours." },
  },
  festival: {
    intro: "One design that changes with the festival. For Eid it brings lanterns, a crescent moon and twinkling stars; for Diwali, diyas that flicker and hanging lamps; for Christmas, falling snow and baubles; for New Year, fireworks against a midnight sky. The greeting and the music change with it.",
    suits: "Eid, Diwali, Christmas and New Year greetings sent to family groups and friends.",
    tip: "Write the greeting in Urdu, Arabic, Hindi or Uzbek and set the card language so the heading matches.",
    faq: { q: "Does Festival look the same for every festival?", a: "No. The lanterns, diyas, snow or fireworks, the colours and the music are chosen by the occasion you pick, so an Eid card and a Diwali card made with Festival look different." },
  },
  romantic: {
    intro: "Soft hearts float up through a rose-to-purple gradient while the names appear in a script heading. It is gentle rather than glittery, and it is the design most couples on InvitifyCard start with. The message sits on a translucent panel so it stays readable over the motion.",
    suits: "Weddings, engagements, anniversaries and Valentine’s cards; it also works for a baby shower.",
    tip: "Hearts is the default falling effect here; switch to Stars for something quieter.",
    faq: { q: "Is Romantic free?", a: "Yes. Make it, share it and collect RSVPs for free with a small InvitifyCard credit on the card. Premium removes the credit and adds downloads and the invitation website." },
  },
  blush: {
    intro: "Ivory washed with blush, lavender and sage, translucent butterflies drifting across, petals falling through warm light and a sprig swaying in each corner. The names are set in handwriting. It was built from a guest’s brief — romantic, peaceful, whimsical, not luxurious or glittery — and that is exactly what it is.",
    suits: "Garden and daytime weddings, engagements, anniversaries and a soft Valentine’s card.",
    tip: "A photo appears in a round frame with a white border, like a print laid on the paper.",
    faq: { q: "Why does Blush Garden look slightly grainy?", a: "On purpose. A fine film grain sits over the whole card so the pastel washes look like paper and paint rather than a flat screen gradient." },
  },
  deco: {
    intro: "Midnight velvet and gold geometry. A stepped double frame draws itself in, gold sunbursts fan from the top and bottom edges, and the names are set in roman capitals with a slow gold-foil shimmer. It is the look of a 1920s ballroom invitation.",
    suits: "Milestone weddings and anniversaries, a formal engagement, a big birthday, graduation dinners and New Year’s Eve.",
    tip: "Short names look best in these capitals; a long name wraps to two lines and still reads well.",
    faq: { q: "Can Art Deco be another colour than navy?", a: "The gold stays; with Premium custom colours you can change the navy to deep green, burgundy or black and the design keeps its character." },
  },
  glass: {
    intro: "Peach, lilac, sky and mint colour clouds drift slowly behind a frosted glass panel, and a soft highlight sweeps across the glass every few seconds. Tight modern type, no ornament at all. It looks like a well-made app rather than a card shop.",
    suits: "Modern weddings and engagements, baby showers, birthdays, graduations and New Year — anywhere you want clean over decorative.",
    tip: "A photo shows as a rounded square on the glass; faces read well against the blur.",
    faq: { q: "Does Frosted Glass work on older phones?", a: "Yes. The blur is done by the browser, and on a phone that cannot blur the panel is simply translucent white — the card still reads clearly." },
  },
  arch: {
    intro: "A tall terracotta arch rises on cream paper with a sage outline arch behind it, pampas plumes swaying at the edges and a thin italic serif for the names. The words settle inside the arch. It is the boho suite that is everywhere in wedding stationery right now.",
    suits: "Boho and outdoor weddings, engagements, anniversaries and baby showers.",
    tip: "The arch is the terracotta you see; with Premium custom colours it can be rust, olive or dusty blue.",
    faq: { q: "Is Terracotta Arch the same as Arch Portrait?", a: "No. Terracotta Arch is a coloured arch with the words inside it. Arch Portrait puts your own photo inside an arch on ivory — that one is a Premium photo design." },
  },
  celestial: {
    intro: "A midnight sky that twinkles, a constellation drawing itself between the stars, gold dust rising, and a slowly turning astral ring around the names. A crescent moon sits in the corner, which is why it suits Eid as well as a wedding night.",
    suits: "Evening weddings and engagements, anniversaries, Eid, New Year and a dramatic Valentine’s card.",
    tip: "Keep the photo for the invitation website; the card is strongest with just the names in gold.",
    faq: { q: "Why is Celestial offered for Eid?", a: "Because of the crescent and the night sky. Set the card language to Urdu or Arabic and the heading reads Eid Mubarak in that script over the stars." },
  },
  porcelain: {
    intro: "Blue-and-white china. A cobalt toile of sprigs and blooms covers the paper, and the names sit inside a plate whose rim turns slowly. It is the only blue design in the set and the most classic: a formal daytime wedding, a christening-style baby shower, a silver anniversary.",
    suits: "Formal daytime weddings, engagements, anniversaries and traditional baby showers.",
    tip: "A photo appears as a small medallion in the centre of the plate — a portrait works better than a wide shot.",
    faq: { q: "Can Porcelain be another colour than blue?", a: "With Premium custom colours, yes — the toile and the plate rim take the accent colour, so it can be deep green or burgundy china instead of cobalt." },
  },
  coral: {
    intro: "A sun rises into a coral sky, soft clouds drift past, and rolling hills darken toward the bottom. Bold rounded white type on warm colour. It is the cheerful one, made for parties rather than ceremonies.",
    suits: "Birthdays, baby showers, graduation parties, a playful engagement or a summer wedding.",
    tip: "Turn on the Confetti effect — it matches the sunrise better than Hearts.",
    faq: { q: "Is Coral Sunset too casual for a wedding?", a: "For a beach or garden party wedding it is right; for a formal ceremony choose Arch Portrait, Porcelain or Art Deco instead." },
  },
  noir: {
    intro: "Black, white and nothing else. A hairline frame, the names in huge condensed capitals revealed with a wipe, and the heading running as a ticker along the top and bottom. The poster look, for people who find everything else too pretty.",
    suits: "Modern weddings and engagements, a 30th or 40th birthday, graduation, New Year’s Eve and company events.",
    tip: "A photo is shown in black and white inside a thin frame, so any snapshot fits the design.",
    faq: { q: "Does Noir work for a company New Year card?", a: "Yes. Put the company name in the From field, keep the message to two lines, and it reads as a clean corporate greeting." },
  },
  portrait: {
    intro: "Your photo fills the whole card. It opens as a dark envelope sealed in gold with your initial; the seal lifts, the flaps fold back and the photo rises out with the names in script over a soft fade at the bottom. Then the photo drifts slowly, like a film. It is the design couples with a pre-wedding shoot ask for.",
    suits: "Weddings, engagements, save-the-dates, anniversaries and a Valentine’s card with your own picture.",
    tip: "Use a portrait (tall) photo with the faces in the upper half — the names sit over the lower third.",
    faq: { q: "Why is Portrait a Premium design?", a: "A full-screen photo has to be uploaded at full size and stored, which is the Premium upload path. Free cards carry a small photo inside the share link instead." },
  },
  archportrait: {
    intro: "Ivory stationery. A gold arch outline draws itself, your photo rises up into the arch, then the names appear in thin spaced capitals with a gold script ampersand and the date beneath. Quiet, expensive-looking, and the closest thing to a printed invitation.",
    suits: "Weddings, engagements, save-the-dates, anniversaries and baby showers.",
    tip: "Two names separated by “&” or “and” get the gold ampersand automatically; add the event date and it is printed under them.",
    faq: { q: "What if I do not add a photo to Arch Portrait?", a: "The arch holds a soft dusk-coloured wash instead, so the card still looks finished — but the design is made for a photo, and that is what Premium is for." },
  },
  elegant: {
    intro: "Dark, serif and understated: a near-black background, gold accents and a classic serif for the names. Nothing moves except a gentle shimmer and the confetti you choose. It is the safe formal choice for any occasion.",
    suits: "Every occasion on the site — it is the one design offered for all twelve.",
    tip: "Pick the Stars effect for a formal event; Confetti for a party.",
    faq: { q: "Is Elegant the same for a birthday and a wedding?", a: "The look is the same; the heading, the default message and the music change with the occasion you choose." },
  },
  playful: {
    intro: "Bright orange-to-pink colour, bouncy rounded type and confetti that keeps coming. It is loud on purpose, for the kind of birthday where the cake has sparklers.",
    suits: "Children’s and teenagers’ birthdays and a lively baby shower.",
    tip: "Add the birthday star’s photo — it bounces in with the name.",
    faq: { q: "Can I make Playful calmer?", a: "Switch the colour theme to Ocean or Emerald and the effect to Stars, and it becomes a bright but quieter card." },
  },
  botanical: {
    intro: "Soft greenery on ivory: sage leaves in the corners, a thin serif for the names, and petals falling slowly. It is the calm, natural design — a garden on paper.",
    suits: "Garden weddings and engagements, anniversaries, baby showers and a gentle Valentine’s card.",
    tip: "A photo appears in a round frame edged with leaves.",
    faq: { q: "How is Botanical different from Blush Garden?", a: "Botanical is greener and stiller — leaves and a serif on ivory. Blush Garden adds pastel washes, butterflies and handwriting, and moves more." },
  },
  wish: {
    intro: "A cake with a single candle in the dark. The flame flickers, the names glow above it, and the whole card is lit by candlelight. It is made for the moment of making a wish.",
    suits: "Birthdays — especially a card sent at midnight.",
    tip: "Write the message as the wish itself; it reads beautifully under the candle.",
    faq: { q: "Can the guest blow out the candle?", a: "The candle flickers for as long as the card is open; it is an animation, not a game — but children love it all the same." },
  },
  polaroid: {
    intro: "A taped instant photo on kraft paper, slightly tilted, with the names written under it like a caption. The photo is the subject here rather than a small avatar. Without a photo the frame holds the greeting instead.",
    suits: "Birthdays, engagements, anniversaries, graduations and a Valentine’s card with a snapshot.",
    tip: "A square or slightly tall photo fits the window best; it is cropped to the frame automatically.",
    faq: { q: "Does Polaroid need Premium for the photo?", a: "No. The photo on Polaroid is the small inline one every free card can carry. Only the full-screen photo designs — Portrait and Arch Portrait — need Premium." },
  },
  retro: {
    intro: "Seventies pop: mustard, burnt orange, teal and cream in bold stripes and rounded shapes, with chunky type. A birthday card with a record-sleeve feel.",
    suits: "Birthdays for anyone who likes a bit of vintage.",
    tip: "Keep the message short; the stripes are the decoration.",
    faq: { q: "Can I use Retro Pop for a party invitation?", a: "Yes. Add the date, time and venue and the card gets an Event details button with a map and add-to-calendar, plus RSVPs if you turn them on." },
  },
  monogram: {
    intro: "Gold initials on a deep navy-black field, with the full names beneath in a classic serif. The initials are taken from the names you type, so a card for Aisha and Bilal shows A and B in gold.",
    suits: "Weddings, engagements, anniversaries, Eid and Diwali greetings, graduations.",
    tip: "Type the names as “Aisha & Bilal” — the initials are read from each name.",
    faq: { q: "What if the names are in Urdu or Arabic?", a: "The monogram shows the first letter of each name in that script, and the text lays out right-to-left on its own." },
  },
  mehndi: {
    intro: "Henna patterns in gold over deep green, with paisleys and vines that draw in from the edges and a warm glow at the centre. Made for Mehndi night and Nikah, and it carries Eid and Diwali just as well.",
    suits: "Mehndi, Nikah and engagement invitations; Eid and Diwali greetings.",
    tip: "Set the card language to Urdu for an Urdu heading; the names and message can be in any language.",
    faq: { q: "Can Mehndi Nights invite guests to several functions?", a: "Yes. With Premium, the invitation website adds a schedule where Mehndi, Nikah and Walima each get their own date, time and venue behind the same link." },
  },
  nikah: {
    intro: "Ivory and emerald with a gold mihrab arch that draws itself in, a girih star lattice behind it and a crescent at the top. The look of a printed Nikah card: light, formal, no glitter. The names rise inside the arch.",
    suits: "Nikah and wedding invitations, engagements and save-the-dates across Pakistan, India, the Gulf and Central Asia.",
    tip: "Write the names and message in Urdu or Arabic — the text lays out right-to-left and the heading can be set to Urdu, Arabic or Uzbek.",
    faq: { q: "Is Nikah appropriate for a Walima too?", a: "Yes. Many families use Nikah for the Nikah and Shaadi for the Barat or Walima, and with Premium one invitation website can carry all the functions." },
  },
  shaadi: {
    intro: "Crimson and gold with marigold garlands swinging from the top and a glow at the centre. The names shimmer in gold foil. It is the Barat and Walima card — rich, celebratory and unmistakably a wedding.",
    suits: "Shaadi, Barat and Walima invitations, engagements and save-the-dates.",
    tip: "Add music — the Shaadi design plays a dhol-style celebration track when the card opens.",
    faq: { q: "Can I use Shaadi in Hindi?", a: "Yes. Write the names and message in Hindi and set the card language to Hindi so the heading matches." },
  },
  suzani: {
    intro: "Uzbek suzani embroidery: rust sun-flowers and indigo vines stitched across cream cloth, with the names in a warm serif. It is made for a to’y and for families from Uzbekistan and across Central Asia.",
    suits: "Weddings, engagements and save-the-dates; it reads as home to Uzbek guests anywhere in the world.",
    tip: "Set the card language to Uzbek or Russian so the heading matches the names.",
    faq: { q: "Is To’y Suzani only for Uzbek weddings?", a: "It was made for them, but anyone who loves embroidery and warm colour uses it — the pattern is the design." },
  },
  darkfloral: {
    intro: "Midnight blooms on a dark garden: deep burgundy and plum flowers emerging from black, a gold rule under the names, and a slow drift of petals. Moody, romantic and very current.",
    suits: "Evening weddings and engagements, anniversaries and a dramatic Valentine’s card.",
    tip: "A photo appears in a round frame edged in gold; a dark or evening photo blends best.",
    faq: { q: "Is Midnight Garden too dark to read on a phone?", a: "No. The names are in a bright serif and the message sits on the darkest part of the card, so the contrast is strong even in sunlight." },
  },
  marble: {
    intro: "White stone with grey veining drawn by hand, a double gold frame and the names in gold foil that catches the light. The light designs in the set are paper; this is the formal one — heavier, colder, and the only light card that carries gold without looking like a birthday.",
    suits: "Formal weddings and engagements, anniversaries and save-the-dates.",
    tip: "A photo appears as a round medallion with a gold edge; a black-and-white photo suits the stone.",
    faq: { q: "Why are the marble veins drawn rather than a photo of marble?", a: "So the card looks identical on every phone and in every export. A real marble texture would change with each browser; the drawn veins never do." },
  },
  stringlights: {
    intro: "Warm bulbs on a string swing gently over a night sky, lighting the names from above. It is the backyard-party feel: an evening engagement, a rooftop anniversary dinner, a barn wedding.",
    suits: "Evening engagements, anniversaries, save-the-dates and relaxed weddings.",
    tip: "Turn on music — the bulbs sway to the opening.",
    faq: { q: "Can String Lights be used for a birthday?", a: "It is offered for wedding-type occasions, but an evening birthday dinner works well with Celestial or Noir, which carry the same mood." },
  },
  editorial: {
    intro: "Magazine-style type on white: a big serif headline, a thin rule, and the message set like a pull quote. No decoration, no colour beyond the accent. It is the design for people who read Kinfolk.",
    suits: "Minimal weddings and engagements, anniversaries, graduation announcements and a modern Valentine’s card.",
    tip: "Write a one-line message — it is set large and looks like a headline.",
    faq: { q: "Can I change Editorial’s accent colour?", a: "Yes, through the colour themes; with Premium custom colours any accent works. The white stays white." },
  },
  luxe: {
    intro: "Black and gold foil. The names shimmer in gold against a near-black field with a fine gold frame and a slow light sweep. It is the design people choose when they want the card to feel expensive.",
    suits: "Every occasion — it is offered for all twelve, from a 50th birthday to Eid to a wedding.",
    tip: "Keep the message short; gold foil reads best in a few words.",
    faq: { q: "How is Golden Luxe different from Art Deco?", a: "Luxe is plain black and gold with a simple frame; Art Deco adds the 1920s geometry — stepped frame, sunbursts and roman capitals." },
  },
  neon: {
    intro: "Glowing neon tubes on a dark wall: the names light up in blue or pink with a soft flicker, and the message sits below in white. It is the party design with an edge.",
    suits: "Birthdays, New Year’s Eve, graduations, a modern engagement and any late-night celebration.",
    tip: "The neon colour follows the colour theme: Midnight for blue, Rose for pink.",
    faq: { q: "Does Neon Glow work for an Eid or Diwali card?", a: "It is offered for them and looks striking with Urdu, Arabic or Hindi text in neon, but Festival, Celestial and Mehndi Nights are the traditional choices." },
  },
};
