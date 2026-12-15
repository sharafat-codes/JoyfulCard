/**
 * The homepage walkthrough video: a real recording of making a wedding
 * invitation on a phone, composed with chapter cards. Chapter times are the
 * ones baked into the video; the homepage seeks to them and Google reads them
 * as key moments (VideoObject → Clip).
 */
export const WALKTHROUGH = {
  src: "/videos/how-to-create-invitation.mp4",
  poster: "/videos/how-to-create-invitation.jpg",
  /** Seconds. */
  duration: 84,
  /** Full ISO 8601 with a timezone: Google flags a bare date as invalid. */
  uploadDate: "2026-11-07T15:18:00+05:00",
  name: "How to make a wedding invitation on InvitifyCard",
  description:
    "A real walkthrough on a phone: choose a design, write the names and message, add your photo, set the date, venue and RSVP, share one link on WhatsApp, and see the invitation open for a guest.",
  chapters: [
    { name: "Choose a design", start: 2.8, end: 18.2 },
    { name: "Write the words", start: 18.2, end: 43.1 },
    { name: "Add the details", start: 43.1, end: 61.3 },
    { name: "Share one link", start: 61.3, end: 67.2 },
    { name: "Guests tap and it opens", start: 67.2, end: 80.1 },
  ],
} as const;

export function isoDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return `PT${m ? `${m}M` : ""}${s}S`;
}
