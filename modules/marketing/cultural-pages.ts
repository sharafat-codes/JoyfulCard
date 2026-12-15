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

export const CULTURAL_PAGES: Record<"nikah" | "mehndi" | "walima" | "baraat" | "dholki", CulturalPage> = {
  nikah: {
    slug: "nikah-invitation",
    title: "Nikah Invitation Card Maker — Urdu or English",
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
      { q: "Is the Nikah design free?", a: "Yes. Making and sharing it is free, RSVPs included, with a small InvitifyCard credit on the card. Premium removes the credit and adds the invitation website and downloads." },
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
      { q: "Is the Mehndi Nights design free?", a: "Yes. Making and sharing it is free, RSVPs included, with a small InvitifyCard credit on the card." },
      { q: "Can I write the card in Urdu or Hindi?", a: "Yes. Write the names and message in Urdu or Hindi and set the card language to match, so the heading is in the same script." },
      { q: "Can the groom's side use it too?", a: "Yes. Put the groom's name in the names line and his family in the From line; the design works for either side." },
      { q: "Will the card play music?", a: "Yes, a wedding melody plays when the guest taps to open it. You can switch it off, or with Premium use your own song." },
      { q: "How do I tell guests the dress code?", a: "Write it in the message, for example \"Dress code: yellow and green\". The message holds up to 400 characters." },
    ],
  },

  walima: {
    slug: "walima-invitation",
    title: "Walima Card Maker — Free, in Urdu or English",
    description:
      "Make an animated Walima invitation card online for free: marble and gold or emerald designs, Dawat-e-Walima wording in Urdu or English, a map and RSVPs.",
    eyebrow: "Walima",
    h1: "Walima invitation cards for the Dawat-e-Walima, animated and free",
    intro: [
      "The Walima is the reception the groom's family gives after the Nikah, usually the day after the Rukhsati or soon after it. It is often the largest dinner of the wedding, and its card comes from the groom's parents: the couple's names, the date, the hall, and the time dinner is served.",
      "Here the Walima card is a link that opens on the guest's phone with the names drawing in over marble and gold, the venue one tap from a map and the date one tap from their calendar. Guests reply on the card, so the family knows the headcount before they confirm it with the caterer.",
    ],
    designs: [
      { id: "marble", why: "White marble and gold foil. Formal, like the banquet hall itself." },
      { id: "nikah", why: "Ivory, emerald and a gold mihrab arch, to match the Nikah card." },
      { id: "shaadi", why: "Crimson and gold with marigold garlands, for a festive Walima." },
      { id: "elegant", why: "Dark and understated, for a simple Walima dinner." },
    ],
    includeHeading: "What a Walima card usually says",
    include: [
      "Bismillah, or Dawat-e-Walima, at the top. Put it at the start of your message.",
      "Who is inviting: the groom's parents, or both families. That goes in the From line.",
      "The couple's names, usually as \"Bilal & Aisha\". They go in the names line.",
      "The date, the time and the venue with its address, in the event details, so guests get a map and a calendar button. Many cards give the time dinner is served as well as the arrival time; write that in the message.",
      "A line asking guests to reply. Turn on RSVPs, and add meal choices if you are offering them.",
    ],
    wording: [
      {
        lang: "en",
        label: "Formal",
        text: "In the name of Allah, the Most Gracious, the Most Merciful. Mr and Mrs Ahmed request the pleasure of your company at the Walima reception of their son Bilal with Aisha. Dinner will be served at 9 pm.",
      },
      {
        lang: "en",
        label: "Warm",
        text: "Alhamdulillah, Bilal and Aisha are married! Please join us for their Walima dinner and share in our happiness. Your presence and your duas mean the world to us.",
      },
      {
        lang: "ur",
        label: "اردو — رسمی",
        text: "بسم اللہ الرحمٰن الرحیم۔ اللہ تعالیٰ کے فضل و کرم سے ہمارے بیٹے بلال کی دعوتِ ولیمہ میں آپ کو اہلِ خانہ سمیت شرکت کی دعوت دی جاتی ہے۔ آپ کی آمد ہمارے لیے باعثِ مسرت ہوگی۔",
      },
      {
        lang: "ur",
        label: "اردو — مختصر",
        text: "بلال اور عائشہ کی دعوتِ ولیمہ میں آپ کی شرکت ہمارے لیے باعثِ عزت ہوگی۔ کھانا رات نو بجے پیش کیا جائے گا۔",
      },
    ],
    more: {
      heading: "Walima for guests abroad, and the other functions",
      body: [
        "Walima cards often travel furthest: to relatives in the UK, the US, Canada and the Gulf who may not make it to the Nikah but want to be there for the reception, or to send their duas. A link reaches them the moment you share it and opens in any phone browser. Write the venue's local time in the message for anyone in another time zone.",
        "If you are also sending Nikah, Mehndi or Baraat cards, make each one in its own design; each gets its own link and its own replies. With Premium, one invitation website can hold every function in a single schedule, each with its own date, time and venue.",
      ],
    },
    faqs: [
      { q: "Who sends the Walima invitation?", a: "Traditionally the groom's family, since they host the Walima. Put the groom's parents or the family name in the From line; some couples now send it themselves." },
      { q: "When is the Walima held?", a: "Usually the day after the Rukhsati, though families often hold it a few days later or on the same day as the Nikah. Put the date and time in the event details so guests have them on a calendar." },
      { q: "Is the Walima card free?", a: "Yes. Making and sharing it is free, RSVPs included, with a small InvitifyCard credit on the card. Premium removes the credit and adds the invitation website and downloads." },
      { q: "Can I write the card in Urdu?", a: "Yes. Write the names and message in Urdu and set the card language to Urdu; the text lays out right-to-left on its own." },
      { q: "Can I send it to family abroad?", a: "Yes. It is a link, so it arrives instantly anywhere and opens in any phone browser, with no app to install." },
      { q: "Can I turn the music off?", a: "Yes. Music is a switch in the editor and is off unless you turn it on." },
    ],
  },

  baraat: {
    slug: "baraat-invitation",
    title: "Baraat Card Maker — Free, in Urdu or English",
    description:
      "Make an animated Baraat (Barat) invitation card online for free: crimson and gold designs, wording in Urdu or English, the arrival time, a map and RSVPs.",
    eyebrow: "Baraat",
    h1: "Baraat invitation cards, animated and sent as one link",
    intro: [
      "The Baraat, often written Barat, is the wedding day itself in many Pakistani and Indian families: the groom's party arrives at the bride's venue, the ceremony takes place, and in Pakistani weddings the evening ends with the Rukhsati. Its card is the main wedding card, and it needs the most exact details: the date, the venue, and the time the Baraat arrives.",
      "Shaadi was made for it: crimson and gold, with marigold garlands that swing in from the top. Send the card as a link and guests get the hall on a map, the date in their calendar, and a way to reply, instead of a photo of a printed card they have to zoom into.",
    ],
    designs: [
      { id: "shaadi", why: "Crimson and gold with marigold garlands. The Baraat card." },
      { id: "luxe", why: "Black and gold foil, for an evening Baraat in a hotel." },
      { id: "deco", why: "Navy and gold, 1920s ballroom lines. Formal without being red." },
      { id: "nikah", why: "Ivory, emerald and gold, when the Nikah is on the same day." },
    ],
    includeHeading: "What a Baraat card usually says",
    include: [
      "Bismillah, or a short dua, at the top. Put it at the start of your message.",
      "Who is inviting: on the bride's side, her parents; on the groom's side, his parents, inviting guests to join the Baraat. That goes in the From line.",
      "The couple's names in the names line, often with the parents' names in the message.",
      "The date, the venue and its address in the event details. In the message, give the Baraat's arrival time, and the Rukhsati time if you want guests to stay for it.",
      "For the groom's side: where the Baraat gathers and when it leaves, so guests can travel together.",
    ],
    wording: [
      {
        lang: "en",
        label: "Bride's family",
        text: "In the name of Allah, the Most Gracious, the Most Merciful. Mr and Mrs Khan request the honour of your presence at the wedding of their daughter Aisha with Bilal. Baraat arrives at 8 pm; Rukhsati at 11 pm.",
      },
      {
        lang: "en",
        label: "Groom's family",
        text: "Join us as we take Bilal's Baraat to bring Aisha home! We gather at our house at 7 pm and leave for the hall together at 7:30 pm. Your duas and your company mean everything to us.",
      },
      {
        lang: "ur",
        label: "اردو — دلہن کی طرف سے",
        text: "بسم اللہ الرحمٰن الرحیم۔ ہماری بیٹی عائشہ کی شادی کی پُرمسرت تقریب میں آپ کو اہلِ خانہ سمیت شرکت کی دعوت دی جاتی ہے۔ بارات کی آمد رات آٹھ بجے اور رخصتی رات گیارہ بجے ہوگی۔",
      },
      {
        lang: "ur",
        label: "اردو — دولہا کی طرف سے",
        text: "بلال کی بارات میں شرکت کے لیے شام سات بجے ہمارے گھر تشریف لائیں۔ بارات ساڑھے سات بجے روانہ ہوگی۔",
      },
    ],
    more: {
      heading: "Two Baraat cards, one for each side",
      body: [
        "In many families both sides send a card for the same day. The bride's family invites guests to the wedding and gives the arrival and Rukhsati times; the groom's family invites relatives to join the Baraat and says where it sets off. Make one card for each, each in its own design; they have separate links and separate replies.",
        "For guests coming from abroad, a link is easier to forward than a photo of a printed card, and the map works wherever they land. With Premium, one invitation website can list the Mehndi, Nikah, Baraat and Walima in a single schedule.",
      ],
    },
    faqs: [
      { q: "Is it Baraat or Barat?", a: "Both spellings are used for the same function; Barat is common in Pakistan and Baraat in India and abroad. Use whichever your family uses on the card." },
      { q: "Is the Shaadi design free?", a: "Yes. Making and sharing it is free, RSVPs included, with a small InvitifyCard credit on the card. Premium removes the credit and adds the invitation website and downloads." },
      { q: "Where do I put the arrival and Rukhsati times?", a: "Put the start time in the event details, which gives guests a calendar button, and write the Baraat arrival and Rukhsati times in the message." },
      { q: "Can I write the card in Urdu or Hindi?", a: "Yes. Write the names and message in Urdu or Hindi and set the card language to match, so the heading is in the same script." },
      { q: "Can guests reply that they are coming?", a: "Yes. Turn on RSVPs: guests reply on the card with how many are coming, and you see the replies in your dashboard." },
    ],
  },

  dholki: {
    slug: "dholki-invitation",
    title: "Dholki Invitation Card Maker — Free & Animated",
    description:
      "Make an animated Dholki invitation card for free: henna-green and marigold designs, wording in English or Urdu, the nights and the address. One link.",
    eyebrow: "Dholki",
    h1: "Dholki invitation cards for the singing nights before the wedding",
    intro: [
      "Dholki nights are the evenings before a wedding when family and friends gather at home around the dholak to sing, clap and practise for the Mehndi. They are informal, often several nights in a row, and the invitation is almost always a WhatsApp message to the family group.",
      "A Dholki card should feel like that: bright, quick to read, and easy to forward. Mehndi Nights puts gold henna patterns over deep green, and the card opens with them drawing in from the edges. Add the address and the start time, and guests can tap straight through to a map.",
    ],
    designs: [
      { id: "mehndi", why: "Gold henna, paisleys and vines on deep green." },
      { id: "shaadi", why: "Crimson, gold and marigold garlands, for a louder night." },
      { id: "stringlights", why: "Warm bulbs over a night sky, for a Dholki in the courtyard or on the roof." },
      { id: "blush", why: "Pastels, butterflies and petals, for a softer, daytime gathering." },
    ],
    includeHeading: "What to put on a Dholki card",
    include: [
      "Whose wedding it is: the bride's or the groom's name in the names line.",
      "Who is hosting: usually the family, sometimes the cousins. That goes in the From line.",
      "The first night's date, the start time and the address in the event details, so guests get a map and a calendar button. List the other nights in the message, for example \"every evening from the 10th to the 14th\".",
      "What to bring and wear, if anything: a colour for the night, your best tappay, or just your voice.",
      "Whether it is women only or for everyone, and whether children are welcome.",
    ],
    wording: [
      {
        lang: "en",
        label: "Lively",
        text: "The dholak is out! Join us for Aisha's Dholki nights: songs, tappay and a lot of laughter. Every evening from the 10th to the 14th, from 8 pm. Bring your voice!",
      },
      {
        lang: "en",
        label: "Simple",
        text: "We are starting the wedding celebrations with a Dholki at home. Please join us for an evening of music, food and family before Bilal's wedding.",
      },
      {
        lang: "ur",
        label: "اردو — دوستانہ",
        text: "عائشہ کی ڈھولکی کی رونق بڑھانے کے لیے ضرور تشریف لائیں! گیت، ٹپے اور ڈھیر ساری خوشیاں۔ ہر شام آٹھ بجے سے۔",
      },
      {
        lang: "ur",
        label: "اردو — خاندان",
        text: "بلال کی شادی کی خوشی میں ہمارے گھر ڈھولکی کا اہتمام کیا گیا ہے۔ آپ کو اہلِ خانہ سمیت شرکت کی دعوت دی جاتی ہے۔",
      },
    ],
    more: {
      heading: "One card for several nights",
      body: [
        "Dholki usually runs over more than one evening. Put the first night in the event details and list the rest in the message; when plans change, edit the card and the same link shows the new dates to everyone who already has it.",
        "The Dholki leads into the Mehndi, the Nikah, the Baraat and the Walima. Make a card for each in its own design, or with Premium put every function on one invitation website with a schedule.",
      ],
    },
    faqs: [
      { q: "What is a Dholki?", a: "A gathering in the days before a Pakistani or North Indian wedding where family and friends sing wedding songs around the dholak, a hand drum. It is informal and usually held at home." },
      { q: "Is the Dholki card free?", a: "Yes. Making and sharing it is free, RSVPs included, with a small InvitifyCard credit on the card." },
      { q: "Can one card cover several nights?", a: "Yes. Put the first night in the event details and the other dates in the message. You can edit the card later and the same link updates for everyone." },
      { q: "Can I write it in Urdu?", a: "Yes. Write the names and message in Urdu and set the card language to Urdu; the text lays out right-to-left on its own." },
      { q: "Will the card play music?", a: "Only if you switch it on. With Premium you can upload your own song, such as a recording from your first Dholki night." },
    ],
  },
};
