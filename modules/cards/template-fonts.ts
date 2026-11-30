import { Bebas_Neue, Cinzel, Cormorant_Garamond, Great_Vibes, Nunito, Pinyon_Script, Plus_Jakarta_Sans } from "next/font/google";

/**
 * The display fonts the card designs use, self-hosted through next/font.
 * They used to arrive by `@import` of fonts.googleapis.com inside each
 * design's CSS: a render-blocking request to another origin per design, up
 * to eight on the gallery.
 *
 * preload: false — every page that shows designs imports all of them, and
 * preloading would fetch fonts for designs that are not on screen. Each face
 * downloads when a design on the page uses it. All character subsets stay
 * available (Cyrillic names included where the family has it); `subsets` only
 * governs preloading.
 */
export const cormorant = Cormorant_Garamond({ style: ["normal", "italic"], display: "swap", preload: false });
export const pinyon = Pinyon_Script({ weight: "400", display: "swap", preload: false });
export const greatVibes = Great_Vibes({ weight: "400", display: "swap", preload: false });
export const nunito = Nunito({ display: "swap", preload: false });
export const cinzel = Cinzel({ display: "swap", preload: false });
export const jakarta = Plus_Jakarta_Sans({ display: "swap", preload: false });
export const bebas = Bebas_Neue({ weight: "400", display: "swap", preload: false });
