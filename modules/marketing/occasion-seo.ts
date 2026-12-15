import type { Occasion } from "@/modules/cards/types";

/**
 * Search-facing words for each maker page, written the way people type the
 * search: "online anniversary invitation card maker", "graduation party
 * invitation maker", "baby shower invitation maker online". Titles are kept
 * under 48 characters; with the layout's " · InvitifyCard" they land near 60.
 *
 * `wording` are real example texts a host can put straight on the card; the
 * page offers them with a one-tap "Use this wording" link.
 */
export type OccasionSeo = {
  title: string;
  h1: string;
  description: string;
  /** The answer-first line under the H1. Falls back to a generic sentence. */
  intro?: string;
  wording: { label: string; text: string }[];
};

export const OCCASION_SEO: Record<Occasion, OccasionSeo> = {
  wedding: {
    title: "Free Online Wedding Invitation Maker with RSVP",
    h1: "Free online wedding invitation maker — animated, with RSVP",
    description: "Make an animated wedding invitation online for free: Nikah, Shaadi, Mehndi and modern designs. Share one link on WhatsApp, collect RSVPs, add a map.",
    wording: [
      { label: "Classic", text: "Together with their families, Aisha and Bilal invite you to celebrate their wedding. Your presence would mean the world to us." },
      { label: "Nikah", text: "With the blessings of Allah and our parents, we invite you to the Nikah ceremony of Aisha and Bilal. Please join us for dinner afterwards." },
      { label: "Warm & short", text: "We’re getting married! Join us as we begin our new life together. Dinner and celebrations to follow." },
    ],
  },
  engagement: {
    title: "Free Online Engagement Invitation Maker",
    h1: "Free online engagement invitation maker — animated, shared as one link",
    description: "Make an animated engagement invitation online for free. Nikah, Shaadi, Blush and modern designs, shared on WhatsApp with RSVPs, a map and music.",
    wording: [
      { label: "She said yes", text: "She said yes! Please join us to celebrate the engagement of Aisha and Bilal with an evening of dinner, laughter and love." },
      { label: "Families", text: "The families of Aisha and Bilal warmly invite you to the engagement ceremony. Your presence will make our celebration complete." },
      { label: "Short & sweet", text: "Two hearts, one promise. Join us to celebrate our engagement — we can’t wait to see you there." },
    ],
  },
  "save-the-date": {
    title: "Save the Date Maker — Free, Digital & Animated",
    h1: "Save the date maker — free digital cards with an add-to-calendar button",
    description: "Create a digital save the date online for free: 23 free animated designs, an Add to calendar button and a map. Share one link on WhatsApp or by text.",
    intro: "Add your names, the date and the city, pick a design, and share the link. Guests tap it, the card opens with the Bridal Chorus, and one more tap puts your date in their calendar. Free to make and share; guests need no app.",
    wording: [
      { label: "Classic", text: "Save the date! Aisha and Bilal are getting married. Formal invitation to follow — we hope you can celebrate with us." },
      { label: "Playful", text: "Clear your calendar — we’re tying the knot! Details to come, but we wanted you to know first." },
      { label: "Destination", text: "Pack your bags: we’re getting married in Lahore. Save the date; the invitation and travel details are on their way." },
    ],
  },
  birthday: {
    title: "Free Online Birthday Invitation & Card Maker",
    h1: "Free online birthday invitation and card maker — animated",
    description: "Make an animated birthday card or party invitation online for free. Add a photo and music, share one link on WhatsApp, and collect RSVPs for the party.",
    wording: [
      { label: "Party", text: "You’re invited to Sarah’s birthday party! Join us for cake, games and a lot of laughter. Let us know if you can make it." },
      { label: "Greeting", text: "Happy birthday! Wishing you a year full of joy, laughter and everything you’ve been hoping for. Enjoy your day." },
      { label: "Milestone", text: "Fifty years young! Come celebrate a milestone birthday with dinner, music and good company. Dress to impress." },
    ],
  },
  "baby-shower": {
    title: "Baby Shower Invitation Maker — Free, with RSVPs",
    h1: "Make your own baby shower invitations — free, animated, with RSVP",
    description: "Create a baby shower invitation online for free: soft animated designs, a photo, Twinkle Twinkle and RSVPs so you know the headcount. One link to share.",
    intro: "Add who the shower is for, the date and the place, pick one of ten soft designs, and share the link on WhatsApp or by text. Guests RSVP on the card itself, so you know how many are coming. Free to make and share; guests need no app.",
    wording: [
      { label: "Classic", text: "A little one is on the way! Please join us for a baby shower honouring Emma. Let’s celebrate before the bundle of joy arrives." },
      { label: "Couples", text: "Oh baby! Join us to shower Emma and Jack with love before their little one arrives. Brunch, games and gifts for baby." },
      { label: "Short", text: "Diapers, onesies and a whole lot of love — join us to celebrate the baby on the way." },
    ],
  },
  anniversary: {
    title: "Online Anniversary Invitation Card Maker",
    h1: "Online anniversary invitation card maker — free and animated",
    description: "Make an animated anniversary card or party invitation online for free. Add a photo of the two of you and music, share one WhatsApp link, collect RSVPs.",
    wording: [
      { label: "Party", text: "Please join us to celebrate 25 years of love as Ahmed and Fatima renew their vows. Dinner and dancing to follow." },
      { label: "For your partner", text: "Happy anniversary, my love. Another year of us, and I would choose you all over again. Here’s to many more." },
      { label: "From the children", text: "Fifty golden years! The children of Ahmed and Fatima invite you to celebrate their parents’ anniversary with a family dinner." },
    ],
  },
  graduation: {
    title: "Graduation Invitation Maker — Free, with RSVPs",
    h1: "Create your own graduation invitations — free, animated, with RSVP",
    description: "Create a graduation party invitation or announcement online for free: 11 free animated designs, the graduate’s photo, Pomp and Circumstance and RSVPs.",
    intro: "Add the graduate’s name and photo, pick a design, and share the link. Without a date it is a congratulations card or announcement; add the party’s date and place and it becomes an invitation with RSVPs. Free to make and share; guests need no app.",
    wording: [
      { label: "Party", text: "The tassel was worth the hassle! Join us to celebrate Sarah’s graduation with food, music and friends." },
      { label: "Announcement", text: "Proudly announcing that Sarah has graduated with a Bachelor of Science. Thank you to everyone who helped her get here." },
      { label: "Congratulations", text: "Congratulations on your graduation! All your hard work has paid off — here’s to the bright future ahead." },
    ],
  },
  valentine: {
    title: "Free Online Valentine's Card Maker, Animated",
    h1: "Free online Valentine’s card maker — animated, with music",
    description: "Make an animated Valentine’s card online for free: floating hearts, your photo and music. Shared as a private link on WhatsApp, so only they see it.",
    wording: [
      { label: "Romantic", text: "Every day with you feels like Valentine’s Day. Thank you for being my favourite person. I love you." },
      { label: "Playful", text: "Roses are red, violets are blue, nobody makes me laugh the way you do. Happy Valentine’s Day!" },
      { label: "Long distance", text: "Miles apart but never far from my heart. Counting the days until I see you again. Happy Valentine’s Day." },
    ],
  },
  iftar: {
    title: "Iftar & Ramadan Invitation Maker — Free, RSVP",
    h1: "Iftar invitation maker — free animated Ramadan invitations with RSVP",
    description: "Make an iftar invitation online for free: lanterns, a crescent moon, the date and iftar time, a map and RSVPs. Share one link on WhatsApp or by text.",
    intro: "Add who is hosting, the date, the iftar time and the address, pick a design, and share the link. Guests see lanterns and a crescent moon, tap for the map, and reply on the card so you know how many places to set. Free to make and share; guests need no app.",
    wording: [
      { label: "Family", text: "Ramadan Mubarak! Please join us to break the fast together at our home. Iftar is at sunset, followed by dinner. We would love to have you with us." },
      { label: "Friends & colleagues", text: "This Ramadan we are hosting an iftar, and we would love you to join us whether or not you are fasting. Come at sunset to share dates, dinner and good company." },
      { label: "Formal", text: "With the blessings of Allah, we invite you to an iftar dinner at our home. Your presence would be an honour for us. Kindly let us know if you can join." },
    ],
  },
  eid: {
    title: "Free Animated Eid Mubarak Card Maker",
    h1: "Free animated Eid Mubarak card maker — Urdu, Arabic and English",
    description: "Make an animated Eid Mubarak card online for free: lanterns, a crescent moon and your greeting in Urdu, Arabic or English. Share one link on WhatsApp.",
    wording: [
      { label: "Classic", text: "Eid Mubarak! May Allah accept your fasts and prayers and fill your home with peace, happiness and blessings." },
      { label: "Family", text: "Wishing you and your family a blessed Eid. May this day bring you closer to those you love and to Allah’s mercy." },
      { label: "Short", text: "Eid Mubarak to you and yours. May every moment of this Eid be filled with joy." },
    ],
  },
  diwali: {
    title: "Free Animated Diwali Card Maker Online",
    h1: "Free animated Diwali card maker — diyas that flicker, in English or Hindi",
    description: "Make an animated Happy Diwali card online for free: flickering diyas, lanterns and sparkles, with your message in English or Hindi. One WhatsApp link.",
    wording: [
      { label: "Classic", text: "Happy Diwali! May the festival of lights bring joy, prosperity and good health to you and your family." },
      { label: "Business", text: "Wishing you and your team a bright and prosperous Diwali. Thank you for your trust this year." },
      { label: "Short", text: "May your Diwali sparkle with happiness and light. Shubh Deepavali!" },
    ],
  },
  christmas: {
    title: "Free Animated Christmas Card Maker Online",
    h1: "Free animated Christmas card maker — snow, baubles and your photo",
    description: "Make an animated Christmas card online for free: falling snow, baubles and carols, with your family photo. Share one link on WhatsApp or by email.",
    wording: [
      { label: "Classic", text: "Merry Christmas! Wishing you a season full of warmth, laughter and time with the people you love." },
      { label: "Family update", text: "Merry Christmas from our family to yours! It’s been a year of big changes — we hope the new year brings you joy." },
      { label: "Short", text: "Merry Christmas and a happy New Year! Thinking of you this festive season." },
    ],
  },
  newyear: {
    title: "Free Animated New Year Card Maker Online",
    h1: "Free animated New Year card maker — fireworks at midnight",
    description: "Make an animated New Year card online for free: fireworks against a midnight sky and your wishes for the year ahead. Share one link at midnight.",
    wording: [
      { label: "Classic", text: "Happy New Year! May the year ahead bring you new adventures, good health and everything you wish for." },
      { label: "Business", text: "Thank you for a wonderful year. Wishing you and your team a happy, prosperous New Year." },
      { label: "Short", text: "Cheers to a new year and another chance to get it right. Happy New Year!" },
    ],
  },
};
