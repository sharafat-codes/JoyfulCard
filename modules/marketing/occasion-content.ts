import type { Occasion } from "@/modules/cards/types";

/**
 * The written half of each maker page: what this kind of card is for, how
 * people actually use it, and the questions they ask. Each is written for its
 * occasion — no shared template with words swapped — because a page that is
 * only an editor and one sentence reads as thin to search engines and to the
 * people who land on it.
 *
 * Keep the facts in step with the product: design counts come from OCCASIONS
 * in modules/cards/types.ts, the tunes from MUSIC_LABEL in modules/cards/music.ts.
 */
export type OccasionContent = {
  heading: string;
  body: string[];
  faqs: { q: string; a: string }[];
};

export const OCCASION_CONTENT: Record<Occasion, OccasionContent> = {
  wedding: {
    heading: "A wedding invitation your guests open on their phone",
    body: [
      "Most wedding invitations today arrive on WhatsApp, and a photographed card loses everything that made it beautiful. An animated invitation is made for that screen: it opens full-screen with motion and the Bridal Chorus, shows the couple's names and your message, and carries the date, venue and a map link inside it. Guests can add the event to their calendar in one tap and reply directly on the invitation.",
      "There are twenty-five wedding designs, from soft pastels and botanicals to Nikah, Shaadi and Mehndi designs and Uzbek suzani embroidery, all free to share. With Premium the invitation becomes a full website — a countdown, the schedule for every function, a photo gallery, your own music and the guest list — all behind the same link.",
    ],
    faqs: [
      { q: "Can I include Mehndi, Nikah and Walima in one invitation?", a: "Yes. With Premium, the invitation website has a schedule where each function gets its own date, time, venue and note, so one link covers every event." },
      { q: "How do guests RSVP?", a: "Turn on RSVPs and save the invitation. Guests reply on the invitation itself with their name, whether they are coming, how many people they are bringing and, if you ask, their meal choice. Replies appear in your dashboard and are emailed to you." },
      { q: "Can the invitation be in Urdu or Arabic?", a: "Yes. Write the names and message in any language; Urdu, Arabic and Persian lay out right-to-left automatically, and you can set the card's heading to Urdu, Arabic, Hindi, Russian or Uzbek." },
    ],
  },
  engagement: {
    heading: "Announce the engagement with a card that opens like a gift",
    body: [
      "An engagement card does one of two jobs: sharing the news, or inviting people to celebrate it. Both work here. Write the announcement, add a photo of the two of you, and choose a design; the card opens with the names, your words and falling hearts or confetti. If there is a party or a ring ceremony, add the date, time and venue and the card grows an event panel with a calendar button and a map.",
      "Engagement shares the twenty-five wedding designs, so the invitation you send for the engagement can match the one you later send for the wedding. RSVPs work the same way, and the full guest list with export is part of Premium.",
    ],
    faqs: [
      { q: "Can I use the same design later for the wedding?", a: "Yes. Engagement, wedding and save-the-date share the same designs, so your invitations can match across every event." },
      { q: "Do I need an account?", a: "No. You can make and share a card without signing up. An account is needed to save it, collect RSVPs and see when it was opened." },
    ],
  },
  "save-the-date": {
    heading: "Save the date, months before the invitation",
    body: [
      "A save-the-date goes out early, often six to twelve months ahead, so guests can book flights, ask for leave and hold the day. It should be short: your names, the date, the city, and a way to put it straight into a calendar. Add the date and place in the event details and the card shows an Add to calendar button and a map link.",
      "You do not need the venue or the times yet. The city, or the city and country for guests coming from abroad, is enough at this stage. Use the message, up to 400 characters, for the rest: \"formal invitation to follow\", a note for travelling guests, or a hashtag. It takes any language, and Urdu or Arabic text lays out right-to-left on its own.",
      "Save the date uses the same twenty-five designs as the wedding maker, so the invitation that follows can be in the same design and look like the next chapter rather than a new card. Blush Garden, Botanical and Porcelain are soft and light. Noir, Art Deco and Golden Luxe are dark and formal. Nikah, Shaadi and Mehndi Nights carry South Asian patterns, and Polaroid shows a photo of the two of you as a taped instant print.",
      "To make your engagement photo the whole card, Portrait fills the screen with it and Arch Portrait frames it in a tall arch; both are Premium designs. Every other design is free and can carry a smaller photo.",
      "A digital save the date costs nothing to send, reaches family abroad the moment you share it, and cannot get lost in the post. If some relatives would rather have paper, Premium downloads the card as an image you can print, or as a short video.",
      "RSVPs are optional. Turn them on if an early idea of numbers would help, for example while you are still choosing between venues of different sizes. With Premium the card opens into a full invitation website: a countdown to the day, your story, a photo gallery and who to call, all behind the same link.",
    ],
    faqs: [
      { q: "How early should a save-the-date go out?", a: "Commonly six to eight months before the wedding, and nine to twelve months for a destination wedding or when many guests travel from abroad." },
      { q: "What should a save the date say?", a: "Your names, the date, the city, and that a formal invitation will follow. The venue, times and RSVP can wait for the invitation." },
      { q: "Can guests add it to their calendar?", a: "Yes. Add the date and time and the card shows an Add to calendar button; with a venue or address it also shows a map link." },
      { q: "Is a digital save the date OK to send?", a: "Yes. It reaches everyone at once, including family abroad, and guests can save the date to their calendar in one tap. For anyone who prefers paper, Premium lets you download the card as an image to print." },
      { q: "Does a save the date need an RSVP?", a: "Usually not; RSVPs belong on the invitation. Turn them on here only if you want an early headcount." },
      { q: "Is the save the date maker free?", a: "Yes. Twenty-three of the twenty-five designs, sharing, the calendar button and RSVPs are free, with a small InvitifyCard credit on the card. Portrait and Arch Portrait, built around your own photo, are Premium designs." },
    ],
  },
  birthday: {
    heading: "A birthday card or party invitation that moves",
    body: [
      "A birthday card here is a link rather than a picture: it opens with balloons, confetti or stars, the birthday person's photo in a frame, your message, and Happy Birthday playing once they tap. It is quick to make and arrives instantly wherever they already chat.",
      "If you are throwing a party, add the date, time and place and the same card becomes an invitation, with RSVPs so you know how many to cater for. There are fourteen birthday designs, from classic balloons to a candle to blow out and a retro poster.",
      "For a child's party, Playful and Classic are the bright ones: bouncy type and confetti that keeps coming, or balloons drifting up around a round photo of the birthday star. Wish puts a single candle on a cake that flickers for as long as the card is open. When parents reply to the RSVP they say how many are coming, so one reply covers the whole family.",
      "For a 30th, 40th or 50th, the darker designs carry more weight. Golden Luxe is black and gold foil, Art Deco is a 1920s ballroom in navy and gold, Noir sets the name in huge black-and-white capitals, and Neon Glow lights it up for a late-night party.",
      "If the photo should be the centre of the card, Polaroid shows it as a taped instant print on kraft paper and is free; Portrait fills the whole card with it and is a Premium design. Every other design can carry a smaller photo, usually in a round frame.",
      "A party invitation needs whose birthday it is, the date and start time, and the venue and address. Put those in the event details so guests get a map and an add-to-calendar button, and use the message, up to 400 characters, for anything else: a theme, a dress code, or no gifts, please. For a surprise party, share the link in a group the birthday person is not in, and say so in the message.",
    ],
    faqs: [
      { q: "Can I add a photo?", a: "Yes. The photo is resized in your browser and appears in a frame on the card." },
      { q: "Is it a card or an invitation?", a: "Either. Without event details it is a birthday card; add a date and venue and it becomes a party invitation with RSVPs." },
      { q: "Does it play Happy Birthday?", a: "Yes, when the card opens. Phones only allow sound after a tap, so it starts when the guest taps to open the card. You can turn the music off in the editor." },
      { q: "Can parents RSVP for their children?", a: "Yes. The RSVP asks how many are coming, including the person replying, and can also ask for the names of everyone they bring." },
      { q: "Can I put it on my WhatsApp status?", a: "The link can be shared anywhere for free. To post the card itself as a status, Premium lets you download it as an image or an MP4 video." },
      { q: "Is the birthday maker free?", a: "Yes. Thirteen of the fourteen birthday designs, sharing and RSVPs are free, with a small InvitifyCard credit on the card. Portrait, which fills the card with your own photo, is a Premium design." },
    ],
  },
  "baby-shower": {
    heading: "Baby shower invitations, soft and simple",
    body: [
      "A baby shower invitation is usually sent by a friend or relative to a small circle, and what guests need is clear: when, where, who it is for, and whether to RSVP. The designs here are gentle and playful, and the card plays Twinkle, Twinkle, Little Star when it opens.",
      "There are ten baby shower designs. Add the event details for a calendar button and map, and turn on RSVPs to see the headcount; Premium adds the full guest list, the invitation website and downloads.",
      "For a soft, classic shower, Botanical puts greenery on ivory and Porcelain turns blue-and-white china, which suits a tea party. Terracotta Arch is sage, terracotta and pampas for a boho shower, and Coral Sunset is a warm sunrise if you would rather not choose pink or blue. Playful and Classic are the bright ones, with bouncy type, balloons and confetti.",
      "To put the parents-to-be or a bump photo at the centre, Arch Portrait shows it large in a tall arch with the names in thin capitals; it is a Premium design. Every other design can carry a smaller photo in a frame.",
      "The invitation needs who the shower is for, the date and start time, and the venue with its address. The names line holds the parents-to-be, and the From line holds whoever is hosting, often a sister, a friend or both grandmothers-to-be. Use the message, up to 400 characters, for the rest: a theme, where you are registered, a dress colour, or whether it is a surprise.",
      "Turn on RSVPs and guests reply on the card itself, saying whether they are coming and how many. If there is a meal, add up to six choices, such as vegetarian, and each guest picks one. The headcount shows in your dashboard, so you can order the cake before the day.",
      "With Premium the card opens into a small website: a story section called Our little one with a few lines and a photo, a gallery of up to twelve photos, a countdown to the shower and a list of contacts, all behind the same link you shared.",
    ],
    faqs: [
      { q: "Are the baby shower designs free?", a: "Yes. Nine of the ten baby shower designs are free to make and share, RSVPs included, with a small InvitifyCard credit on the card. Arch Portrait, built around your own photo, is a Premium design." },
      { q: "Can I collect RSVPs?", a: "Yes. Save the invitation with RSVPs on and guests reply on the card; you see the count in your dashboard." },
      { q: "Who usually sends the baby shower invitation?", a: "Often a close friend or relative hosts and sends it, though many parents-to-be now send their own. Put the host in the From line so guests know who to ask." },
      { q: "When should baby shower invitations go out?", a: "Commonly four to six weeks before the shower, and earlier if guests are travelling. A link can go out the same day you make it." },
      { q: "Can I add the gift registry?", a: "Write where you are registered in the message, for example the shop's name or your list's name. There is no separate registry button." },
      { q: "Can I send it on WhatsApp?", a: "Yes. Share the link in a chat or group and it shows a preview of the card. See the WhatsApp invitation guide for message examples to send with it." },
    ],
  },
  anniversary: {
    heading: "An anniversary card made for two",
    body: [
      "Anniversary cards tend to be private and personal: one message, for one person, about years together. The designs lean dark and elegant, with floating hearts and Canon in D, and a photo of the two of you if you add one.",
      "If you are marking the date with a dinner or a party for family, add the date and venue and the card becomes an invitation. There are twenty-one anniversary designs, all free to share.",
    ],
    faqs: [
      { q: "Can I send it privately?", a: "Yes. The card is a link only you share; it is not listed anywhere and search engines do not index it." },
      { q: "Can it invite people to an anniversary party?", a: "Yes. Add the date, time and venue and guests get a details panel with a calendar button and map, plus RSVPs if you turn them on." },
    ],
  },
  graduation: {
    heading: "Graduation cards and party invitations",
    body: [
      "Graduation is two moments: congratulating the graduate, and inviting people to celebrate. This card does both. Write a message for the graduate with their photo, or add a date and venue to invite family and friends to the party, with Pomp and Circumstance playing as it opens.",
      "An announcement shares the news: the graduate's name, the school, the degree or class year. An invitation adds when and where. Put the graduate in the name field, the school and degree in the message, up to 400 characters, and whoever is sending it, often the parents, in the From line. Leave the event details empty and the card is an announcement; fill them in and it becomes an invitation.",
      "For a graduation party, add the date, time and venue and the card gains an \"Event details\" button with add-to-calendar and a map link. Turn on RSVPs and guests say whether they are coming and how many, so you know the headcount before you order the food. If it is an open house, say so in the message along with the hours, so guests know they can drop in.",
      "There are twelve graduation designs, and eleven are free to share. For a formal look, Noir sets the name in huge black-and-white capitals, Editorial reads like a magazine cover, and Golden Luxe and Art Deco are black and gold. Coral Sunset and Classic are brighter, Neon Glow suits an evening party, and Polaroid shows the graduate's photo as a taped instant print.",
      "Portrait, which fills the whole card with the graduate's photo, is a Premium design. Premium also downloads any card as an image or a short video, for social media or to print.",
      "The same link works for family abroad who want to send their congratulations but cannot attend: it opens in any phone browser, with no app to install.",
    ],
    faqs: [
      { q: "Is the graduation invitation maker free?", a: "Yes. Eleven of the twelve designs, sharing and RSVPs are free, with a small InvitifyCard credit on the card. Portrait, built around the graduate's photo, is a Premium design." },
      { q: "Can I make a graduation announcement instead of an invitation?", a: "Yes. Leave the event details empty and the card is an announcement or a congratulations card; add a date and venue and it becomes a party invitation." },
      { q: "What should a graduation party invitation say?", a: "The graduate's name, the school and degree or class year, the date and start time, and the address. Add whether it is an open house, and anything guests should know about food or gifts." },
      { q: "Can I use it as a party invitation with RSVP?", a: "Yes. Add the event details and switch on RSVPs; guests reply inside the card and you see the list in your dashboard." },
      { q: "Does it play music?", a: "Yes, Pomp and Circumstance when the card opens. Phones only allow sound after a tap, so it starts when the guest taps to open the card. You can turn the music off in the editor." },
      { q: "Can I send it to someone abroad?", a: "Yes. It is a link, so it arrives instantly anywhere and opens in any phone browser without an app." },
    ],
  },
  valentine: {
    heading: "A Valentine's card that is more than a picture",
    body: [
      "A Valentine's card works best when it is personal: their name, your words, and something that feels made rather than forwarded. This one opens with floating hearts and Canon in D, and can carry a photo of the two of you.",
      "There are thirteen designs. The card is shared as a private link, so it reaches only the person you send it to.",
      "If you want to say more than a card can hold, write it: the message takes up to four hundred characters, in any language, and the card lays it out properly. Add music and the card plays it when it opens — or turn music off for something quieter. The Portrait design puts a photo of the two of you full-screen with your words over it.",
    ],
    faqs: [
      { q: "Will they see who sent it?", a: "Only if you add your name in the From field. You can leave it blank." },
      { q: "Can I send it on WhatsApp?", a: "Yes. One tap puts the link in WhatsApp with your message. The card opens full-screen in their browser, no app needed." },
      { q: "Is a Valentine's card free?", a: "Yes. Making and sharing is free with a small InvitifyCard credit on the card. Premium removes the credit and adds downloads." },
    ],
  },
  iftar: {
    heading: "Iftar invitations for Ramadan",
    body: [
      "In Ramadan the fast is broken at sunset, and sharing that meal with family, friends and neighbours is one of the month's best traditions. An iftar invitation has a simple job: who is hosting, which day, what time iftar is, and where. This card carries all of it, and opens on the guest's phone with lanterns swaying and a crescent moon over the names.",
      "The time matters more than for most invitations, because sunset moves a minute or two each day through Ramadan. Write the iftar time for that day in your city, and ask guests to arrive ten or fifteen minutes early so nobody breaks their fast in traffic. If Maghrib prayer, Taraweeh or a late dinner follows, or there is space set aside for prayer, say so in the message.",
      "Put the host in the name line, for example the family's name, and the date, time and address in the event details. Guests then get an Add to calendar button and a map link, which helps when the iftar is somewhere new to them: a hall, a mosque or an office.",
      "Turn on RSVPs and guests reply on the card itself, saying whether they are coming and how many. You can also offer up to six meal choices, such as vegetarian, so you know how much food to prepare. The headcount shows in your dashboard.",
      "Festival is the Ramadan design: hanging lanterns, a crescent moon and a soft glow on deep green. Nikah draws a gold mihrab arch on ivory and emerald, and Celestial is a midnight sky with a crescent in the corner. For a formal dinner, Marble & Gold, Golden Luxe and Art Deco are the dressier ones, and Midnight Garden sets the names among dark florals. String Lights suits an iftar in the garden or on a rooftop.",
      "Many iftars in the UK, the US and Canada include colleagues, neighbours and friends who are not fasting. One line explaining what iftar is, and that they are welcome whether or not they fast, makes the invitation easy to accept. The same link can go in a family WhatsApp group, an office chat or an email.",
      "The message takes up to 400 characters in any language, and Urdu or Arabic text lays out right-to-left on its own. The heading above the names can be set to دعوتِ افطار in Urdu or دعوة إفطار in Arabic. Music is off unless you turn it on, so the card stays quiet by default.",
    ],
    faqs: [
      { q: "What should an iftar invitation say?", a: "Who is hosting, the date, the iftar time and the address. Add whether dinner or Taraweeh follows, whether children are welcome, and a line asking guests to reply." },
      { q: "What time should I put on an iftar invitation?", a: "The sunset (Maghrib) time for that day in your city, since it changes through Ramadan. Many hosts ask guests to arrive ten or fifteen minutes before, so everyone can break the fast on time." },
      { q: "Can I invite friends who are not Muslim?", a: "Yes. Many hosts invite colleagues, neighbours and friends of other faiths. A line such as \"whether or not you are fasting, come and share dates and dinner with us\" tells them they are welcome." },
      { q: "Can I write the invitation in Urdu or Arabic?", a: "Yes. The message takes any language and lays out right-to-left on its own, and the heading can be set to دعوتِ افطار in Urdu or دعوة إفطار in Arabic." },
      { q: "Is the iftar invitation maker free?", a: "Yes. All ten iftar designs, sharing and RSVPs are free, with a small InvitifyCard credit on the card. Premium removes the credit and adds the full guest list and downloads." },
      { q: "Does the card play music?", a: "Only if you turn it on, and then it is a short celebration chime, not a nasheed or recitation. It is off by default." },
    ],
  },
  eid: {
    heading: "Eid Mubarak cards for family and friends",
    body: [
      "On Eid morning, greetings go out to dozens of people at once, mostly on WhatsApp. An animated Eid card stands out from the forwarded images: it opens with lanterns, a crescent moon and twinkling stars, with your message and the name of the person you are greeting, and a gentle celebration chime rather than borrowed religious music.",
      "The wording suits both Eid al-Fitr and Eid al-Adha, and you can change it. Write in Urdu or Arabic if you like — the text lays out right-to-left on its own — and set the heading to Eid Mubarak in Urdu, Arabic or Uzbek. There are seven designs, all free to share.",
    ],
    faqs: [
      { q: "Does it work for Eid al-Adha too?", a: "Yes. The default message is a general Eid Mubarak; edit it to mention either Eid." },
      { q: "Can I write the greeting in Urdu?", a: "Yes. Urdu, Arabic and Persian text lays out right-to-left automatically, and the card's heading can be set to Urdu." },
    ],
  },
  diwali: {
    heading: "Happy Diwali cards with diyas that flicker",
    body: [
      "A Diwali card should feel warm: marigold, light, and good wishes for the year ahead. This one opens with flickering diyas, hanging lanterns and drifting sparkles, with your message and a short celebration chime.",
      "Write the greeting in English or Hindi — the heading can be set to Hindi too. There are six designs, all free to share, and a Premium download gives you an image or video for WhatsApp status.",
      "A Diwali greeting usually goes to many people at once: family groups, colleagues, clients. Make one card with a general message and share the same link everywhere, or make a few versions with different names. Each card opens the same way for every person: full-screen, with the diyas lit and the music playing.",
    ],
    faqs: [
      { q: "Can I make it in Hindi?", a: "Yes. Write the message in Hindi and set the card language to Hindi so the heading matches." },
      { q: "Can I send one card to a whole group?", a: "Yes. Leave the name general (\"Dear friends\") and share the one link in the group. Everyone who opens it sees the same card." },
      { q: "Does the music play on WhatsApp?", a: "The card opens in the phone's browser with a tap-to-open screen, and the music starts from that tap. That is how browsers allow sound." },
    ],
  },
  christmas: {
    heading: "Christmas cards that arrive instantly",
    body: [
      "A Christmas card here is a link that opens full-screen with falling snow, baubles and Deck the Halls, so it costs nothing to send however long your list is. Add a photo, write your message, and share it on WhatsApp, by email or anywhere else.",
      "There are four designs, all free to share, and a Premium download turns the card into an image or a short video you can post or print.",
      "The message takes up to four hundred characters, enough for a short family update rather than just a greeting. Write it in any language; the card sets the text correctly. If you print cards too, the Premium PDF is a 5×7 inch card with bleed, ready for a print shop.",
    ],
    faqs: [
      { q: "Can I add a photo?", a: "Yes. Add a family photo and it appears framed on the card; it is resized in your browser before it is used." },
      { q: "Can I print it?", a: "With Premium, yes: a print-ready 5×7 inch PDF with bleed, from the same design." },
    ],
  },
  newyear: {
    heading: "New Year cards with fireworks",
    body: [
      "At midnight everyone is messaging at once. A New Year card that opens with fireworks against a midnight sky, your wishes and Auld Lang Syne gets noticed among the forwarded images.",
      "There are eight designs, all free to share. Write your wishes in any language, and add a photo if you like.",
      "Businesses use it too: a New Year card to clients with the company name in the From field, shared as one link in email or WhatsApp, costs nothing however long the list. Noir and Art Deco are the designs that suit a company; Celestial and Festival suit family.",
    ],
    faqs: [
      { q: "Can I schedule it to send at midnight?", a: "Not automatically — but the card is ready the moment you share the link, so you can send it on the stroke of midnight yourself." },
      { q: "Can a business send it?", a: "Yes. Put the company name in From, keep the message short, and share the link. Premium removes the InvitifyCard credit." },
    ],
  },
};
