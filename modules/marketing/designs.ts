import { CARD_TEMPLATES, OCCASIONS, defaultCard, type CardData, type Occasion, type TemplateId, PHOTO_TEMPLATES } from "@/modules/cards/types";

/** An abstract couple-at-dusk image, so photo designs preview as intended. Relative: it must work on any host. */
export const SAMPLE_PHOTO = "/sample-couple.jpg";

export type DesignStyle = "classic" | "modern" | "luxury" | "cultural" | "playful";

export const DESIGN_STYLES: { id: DesignStyle; label: string }[] = [
  { id: "classic", label: "Classic & elegant" },
  { id: "modern", label: "Modern & minimal" },
  { id: "luxury", label: "Luxury" },
  { id: "cultural", label: "Cultural" },
  { id: "playful", label: "Playful" },
];

/** How each template is filed in the gallery, plus a one-line sell. */
const META: Record<TemplateId, { style: DesignStyle; blurb: string }> = {
  classic: { style: "classic", blurb: "Balloons, confetti and a warm gradient." },
  festival: { style: "cultural", blurb: "Lanterns, diyas, snow or fireworks — it adapts to the festival." },
  romantic: { style: "classic", blurb: "Floating hearts and a script heading." },
  elegant: { style: "classic", blurb: "Dark, serif and understated." },
  playful: { style: "playful", blurb: "Bright colours and bouncy type." },
  botanical: { style: "classic", blurb: "Soft greenery on ivory." },
  wish: { style: "playful", blurb: "A candle to blow out." },
  polaroid: { style: "modern", blurb: "Your photo, pinned like a print." },
  retro: { style: "playful", blurb: "Seventies pop colours." },
  monogram: { style: "luxury", blurb: "Gold initials on black." },
  mehndi: { style: "cultural", blurb: "Henna patterns and deep green — made for Mehndi and Nikah." },
  darkfloral: { style: "luxury", blurb: "Midnight blooms on a dark garden." },
  marble: { style: "luxury", blurb: "Veined marble with gold foil." },
  stringlights: { style: "modern", blurb: "Warm bulbs over a night sky." },
  editorial: { style: "modern", blurb: "Magazine-style type on white." },
  luxe: { style: "luxury", blurb: "Black and gold foil." },
  neon: { style: "modern", blurb: "Glowing neon on dark." },
  blush: { style: "classic", blurb: "Soft pastels, butterflies and petals — dreamy, not glittery." },
  nikah: { style: "cultural", blurb: "Ivory and emerald with a gold mihrab arch that draws itself in." },
  shaadi: { style: "cultural", blurb: "Crimson and gold, marigold garlands — Barat and Walima." },
  suzani: { style: "cultural", blurb: "Uzbek suzani embroidery: rust sun-flowers and indigo vines." },
  deco: { style: "luxury", blurb: "Midnight velvet and gold geometry — a 1920s ballroom." },
  glass: { style: "modern", blurb: "Frosted glass over drifting colour — clean and current." },
  arch: { style: "modern", blurb: "Terracotta arch, sage and pampas — the boho suite." },
  celestial: { style: "luxury", blurb: "A twinkling night sky, a constellation and gold dust." },
  porcelain: { style: "classic", blurb: "Blue-and-white china — cobalt toile and a plate that slowly turns." },
  coral: { style: "playful", blurb: "A sun rising into a coral sky — warm and friendly." },
  noir: { style: "modern", blurb: "Black, white and huge type — the poster look." },
  portrait: { style: "modern", blurb: "Your photo fills the card — names in script over a soft fade." },
  archportrait: { style: "classic", blurb: "Your photo in a tall arch on ivory, names in thin capitals." },
};

export type Design = {
  id: TemplateId;
  name: string;
  pro: boolean;
  style: DesignStyle;
  blurb: string;
  /** Occasions this design is offered for, in site order. */
  occasions: Occasion[];
};

const OCCASION_ORDER = Object.keys(OCCASIONS) as Occasion[];

export const DESIGNS: Design[] = CARD_TEMPLATES.map((t) => ({
  id: t.id,
  name: t.name,
  pro: !!t.pro,
  ...META[t.id],
  occasions: OCCASION_ORDER.filter((o) => OCCASIONS[o].templates.includes(t.id)),
}));

/** The static preview image of a design worded for an occasion (public/previews, captured from /preview). */
export function previewImage(id: TemplateId, occasion: Occasion) {
  return `/previews/${occasion}/${id}.jpg`;
}

/** Festivals are proper nouns; the rest read lower-case mid-sentence. */
const PROPER: readonly Occasion[] = ["eid", "diwali", "christmas", "newyear", "valentine", "iftar"];

/** An occasion's name as it reads inside a sentence: "wedding", but "Eid", "New Year". */
export function occasionInSentence(o: Occasion): string {
  const label = OCCASIONS[o].label;
  return PROPER.includes(o) ? label : label.toLowerCase();
}

/** Alt text that says what the picture is, in the words people search with. */
export function previewAlt(d: Design, occasion: Occasion) {
  const kind = ["eid", "diwali", "christmas", "newyear", "valentine"].includes(occasion) ? "card" : "invitation";
  return `${d.name} — animated ${occasionInSentence(occasion)} ${kind} design: ${d.blurb}`;
}

/** A representative card for previewing a design — the first occasion that uses it. */
export function previewCard(d: Design, occasion?: Occasion): CardData {
  const occ = occasion && d.occasions.includes(occasion) ? occasion : d.occasions[0] ?? "birthday";
  const card = defaultCard(occ);
  card.template = d.id;
  card.music = false;
  // Photo designs are nothing without a photo; previews use an abstract one.
  if (PHOTO_TEMPLATES.includes(d.id)) card.photoUrl = SAMPLE_PHOTO;
  return card;
}
