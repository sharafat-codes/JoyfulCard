import type { Occasion } from "@/modules/cards/types";

/**
 * The occasions the site promotes, in the order they appear. Weddings lead
 * because that is who pays; festivals sit last because they are seasonal.
 */
export const FEATURED_OCCASIONS: { id: Occasion; title: string; blurb: string; emoji: string }[] = [
  { id: "wedding", title: "Wedding", blurb: "Nikah, Mehndi, Barat — one link for every guest.", emoji: "💍" },
  { id: "engagement", title: "Engagement", blurb: "Announce the yes with a card that opens like a gift.", emoji: "💐" },
  { id: "save-the-date", title: "Save the Date", blurb: "A date your guests can tap into their calendar.", emoji: "📅" },
  { id: "birthday", title: "Birthday", blurb: "Balloons, confetti and a photo of the birthday star.", emoji: "🎂" },
  { id: "baby-shower", title: "Baby Shower", blurb: "Soft, playful designs with RSVP built in.", emoji: "🍼" },
  { id: "anniversary", title: "Anniversary", blurb: "Celebrate the years with something made for two.", emoji: "💞" },
  { id: "graduation", title: "Graduation", blurb: "Invite everyone who helped get here.", emoji: "🎓" },
  { id: "iftar", title: "Iftar", blurb: "Lanterns and a crescent for your Ramadan iftar, with RSVPs.", emoji: "🏮" },
  { id: "valentine", title: "Valentine's", blurb: "A love note that moves.", emoji: "❤️" },
  { id: "eid", title: "Eid", blurb: "Lanterns and a crescent moon — Eid Mubarak in a tap.", emoji: "🌙" },
  { id: "diwali", title: "Diwali", blurb: "Diyas that flicker on every phone.", emoji: "🪔" },
  { id: "christmas", title: "Christmas", blurb: "Snow, baubles and warm wishes.", emoji: "🎄" },
  { id: "newyear", title: "New Year", blurb: "Fireworks for the year ahead.", emoji: "🎆" },
];
