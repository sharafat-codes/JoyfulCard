import type { TemplateId } from "@/modules/cards/types";

/**
 * Pages for the South Asian wedding functions people search for by name
 * ("nikah invitation card", "mehndi invitation card online free"). Each is
 * written for its function — what the card usually says, which designs fit,
 * wording in English and Urdu — and starts the wedding maker with the right
 * design and wording in place. Facts about designs come from design-copy.ts.
 *
 * The Urdu wording is conventional card phrasing; have a native speaker read
 * any new line before it ships.
 */
export type CulturalPage = {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string[];
  /** Designs shown, first one is the page's main design. */
  designs: { id: TemplateId; why: string }[];
  includeHeading: string;
  include: string[];
  wording: { lang: "en" | "ur"; label: string; text: string }[];
  more: { heading: string; body: string[] };
  faqs: { q: string; a: string }[];
};

export const CULTURAL_PAGES: Record<"nikah" | "mehndi", CulturalPage> = {
  nikah: {
    slug: "nikah-invitation",
    title: "Nikah Invitation Card Maker, Animated, in Urdu or English",
    description:
      "Make an animated Nikah invitation card online for free: an emerald and gold mihrab design, wording in Urdu or English, and RSVPs. Share one link on WhatsApp.",
    eyebrow: "Nikah",
    h1: "Nikah invitation cards, animated and sent as one link",
    intro: [
      "A Nikah card is usually the most formal invitation of a wedding: the Bismillah at the top, both families named, the time of the Nikah and where dinner follows. Here it opens on the guest's phone as an animated card instead of a photographed print, with the venue on a map, the date one tap from their calendar, and a way to reply.",
      "The Nikah design was made for it: ivory and emerald, with a gold mihrab arch that draws itself in, a star lattice behind it and a crescent at the top. Write the whole card in Urdu or Arabic if you prefer; the text lays out right-to-left and the card's heading can be set to Urdu or Arabic too.",
    ],
    designs: [
      { id: "nikah", why: "Ivory, emerald and a gold mihrab arch. The formal Nikah card." },
      { id: "shaadi", why: "Crimson and gold with marigold garlands, for the Barat and Walima." },
      { id: "mehndi", why: "Gold henna patterns on deep green, for the Mehndi night." },
      { id: "elegant", why: "Dark and understated, if you want something plainer." },
    ],
    includeHeading: "What a Nikah card usually says",
    include: [
      "Bismillah, or a short dua, at the top. Put it at the start of your message.",
      "Who is inviting: usually the parents or both families. That goes in the From line.",
      "The bride's and groom's names, often with their parents' names. Names go in the names line; parents' names fit in the message.",
      "The date and the time of the Nikah, and the venue with its address. These go in the event details, which give guests a map and a calendar button.",
      "Whether dinner follows, and a line asking guests to reply. Turn on RSVPs and add meal choices if you want them.",
    ],
    wording: [
      {
        lang: "en",
        label: "Formal",
        text: "In the name of Allah, the Most Gracious, the Most Merciful. With the blessings of our parents, we invite you to the Nikah of Aisha and Bilal. Dinner will follow.",
      },
      {
        lang: "en",
        label: "Families",
        text: "Together with their families, Aisha and Bilal request the pleasure of your company at their Nikah ceremony. Your presence and your duas mean the world to us.",
      },
      {
        lang: "ur",
        label: "اردو — رسمی",
        text: "بسم اللہ الرحمٰن الرحیم۔ اللہ تعالیٰ کے فضل و کرم سے ہم آپ کو عائشہ اور بلال کی تقریبِ نکاح میں شرکت کی دعوت دیتے ہیں۔ آپ کی شرکت ہمارے لیے باعثِ مسرت ہوگی۔",
      },
      {
        lang: "ur",
        label: "اردو — مختصر",
        text: "آپ کو اور آپ کے اہلِ خانہ کو عائشہ اور بلال کے نکاح کی پُرمسرت تقریب میں دلی دعوت دی جاتی ہے۔ نکاح کے بعد عشائیہ کا اہتمام ہے۔",
      },
    ],
    more: {
      heading: "Mehndi, Nikah, Barat and Walima on one link",
      body: [
        "Many families send a different card for each function. You can do that here: make one invitation per function, each with its own design, date and venue. Many use Nikah for the Nikah, Mehndi Nights for the Mehndi and Shaadi for the Barat or Walima.",
        "Or send one link for everything. With Premium the invitation becomes a website with a schedule where every function has its own date, time, venue and note, under a countdown to the Nikah.",
      ],
    },
    faqs: [
      { q: "Is the Nikah design free?", a: "Yes. Making and sharing it is free, RSVPs included, with a small Invitify credit on the card. Premium removes the credit and adds the invitation website and downloads." },
      { q: "Can I write the card in Urdu?", a: "Yes. Write the names and message in Urdu and set the card language to Urdu, so the heading reads آپ مدعو ہیں. Arabic works the same way." },
      { q: "Can I turn the music off for a Nikah?", a: "Yes. Music is a switch in the editor; with it off, the card opens in silence." },
      { q: "Where do both families' names go?", a: "Put the bride's and groom's names in the names line, the families in the From line, and the parents' names in the message if you want them on the card." },
      { q: "Can guests reply that they are coming?", a: "Yes. Turn on RSVPs: guests reply on the card with their name and how many are coming, and you see the replies in your dashboard." },
    ],
  },

  mehndi: {
    slug: "mehndi-invitation",
    title: "Mehndi Invitation Card Maker, Animated and Free",
    description:
      "Make an animated Mehndi invitation card online for free: gold henna patterns on deep green, wording in English or Urdu, a dress code, RSVPs. One WhatsApp link.",
    eyebrow: "Mehndi",
    h1: "Mehndi invitation cards that open like the night itself",
    intro: [
      "The Mehndi is the loud, colourful night before the Nikah: henna, dholki, songs and a dress code everyone actually follows. Its card can be less formal than the Nikah card, and it is almost always sent on WhatsApp, to cousins and friends first.",
      "Mehndi Nights was made for it: gold henna patterns over deep green, with paisleys and vines that draw in from the edges and a warm glow at the centre. Add the venue and time, write the dress code in the message, and guests reply on the card so you know how many are coming.",
    ],
    designs: [
      { id: "mehndi", why: "Gold henna, paisleys and vines on deep green." },
      { id: "shaadi", why: "Crimson and gold with marigold garlands, for a louder night." },
      { id: "blush", why: "Pastels, butterflies and petals, for a daytime or garden Mehndi." },
      { id: "nikah", why: "Emerald and gold, if the Mehndi and Nikah share a card." },
    ],
    includeHeading: "What to put on a Mehndi card",
    include: [
      "Whose Mehndi it is: the bride's, the groom's, or a joint night. Put the name in the names line.",
      "Who is hosting: the family, or the friends throwing it. That goes in the From line.",
      "The date, the start time and the venue with its address, in the event details, so guests get a map and a calendar button.",
      "The dress code. Mehndi nights often have colours, such as yellow and green; say so in the message.",
      "Anything else guests should know: a dholki rehearsal, a dance, whether children are welcome.",
    ],
    wording: [
      {
        lang: "en",
        label: "Lively",
        text: "Bring your dancing shoes! Join us for Aisha's Mehndi: dholki, henna and a lot of singing. Dress code: yellow and green.",
      },
      {
        lang: "en",
        label: "Families",
        text: "The families of Aisha and Bilal invite you to the Mehndi celebration, an evening of colour, music and henna before the Nikah.",
      },
      {
        lang: "ur",
        label: "اردو — خاندان",
        text: "ہماری بیٹی عائشہ کی مہندی کی تقریب میں آپ کو اور آپ کے اہلِ خانہ کو دلی دعوت دی جاتی ہے۔ آپ کی آمد ہماری خوشیوں کو دوبالا کر دے گی۔",
      },
      {
        lang: "ur",
        label: "اردو — دوستانہ",
        text: "ڈھولک، مہندی اور گیتوں بھری شام میں ضرور تشریف لائیں! لباس کا رنگ: پیلا اور سبز۔",
      },
    ],
    more: {
      heading: "Dholki nights and the rest of the wedding",
      body: [
        "If there are dholki nights before the Mehndi, make a small card for them too; they are free to make and share. Each card has its own link and its own replies.",
        "To keep every function behind one link, the Premium invitation website has a schedule where the Mehndi, Nikah, Barat and Walima each get their own date, time, venue and note.",
      ],
    },
    faqs: [
      { q: "Is the Mehndi Nights design free?", a: "Yes. Making and sharing it is free, RSVPs included, with a small Invitify credit on the card." },
      { q: "Can I write the card in Urdu or Hindi?", a: "Yes. Write the names and message in Urdu or Hindi and set the card language to match, so the heading is in the same script." },
      { q: "Can the groom's side use it too?", a: "Yes. Put the groom's name in the names line and his family in the From line; the design works for either side." },
      { q: "Will the card play music?", a: "Yes, a wedding melody plays when the guest taps to open it. You can switch it off, or with Premium use your own song." },
      { q: "How do I tell guests the dress code?", a: "Write it in the message, for example \"Dress code: yellow and green\". The message holds up to 400 characters." },
    ],
  },
};
