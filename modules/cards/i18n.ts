import type { CardData, Occasion } from "@/modules/cards/types";

/**
 * Languages a card can be written in. The host's own text is theirs; this only
 * governs the fixed words the design prints — the "You're invited" line above
 * the names — so an Urdu or Uzbek card is not headed in English.
 */
export const CARD_LANGS = [
  { id: "en", label: "English" },
  { id: "ur", label: "اردو" },
  { id: "ar", label: "العربية" },
  { id: "hi", label: "हिन्दी" },
  { id: "ru", label: "Русский" },
  { id: "uz", label: "Oʻzbekcha" },
] as const;

export type CardLang = (typeof CARD_LANGS)[number]["id"];

export const isCardLang = (v: unknown): v is CardLang => CARD_LANGS.some((l) => l.id === v);

type Table = Partial<Record<Occasion, string>>;

// English comes from OCCASIONS.eyebrow; the rest live here. Where a language
// has no line for an occasion, the English one is used.
const EYEBROWS: Record<Exclude<CardLang, "en">, Table> = {
  ur: {
    wedding: "آپ مدعو ہیں",
    engagement: "آپ مدعو ہیں",
    "save-the-date": "تاریخ محفوظ کر لیں",
    anniversary: "سالگرہِ شادی مبارک",
    birthday: "سالگرہ مبارک",
    "baby-shower": "آپ مدعو ہیں",
    graduation: "آپ مدعو ہیں",
    eid: "عید مبارک",
    iftar: "دعوتِ افطار",
    diwali: "دیوالی مبارک",
    christmas: "کرسمس مبارک",
    newyear: "نیا سال مبارک",
    valentine: "ویلنٹائن مبارک",
  },
  ar: {
    wedding: "أنتم مدعوون",
    engagement: "أنتم مدعوون",
    "save-the-date": "احفظوا التاريخ",
    anniversary: "ذكرى زواج سعيدة",
    birthday: "عيد ميلاد سعيد",
    "baby-shower": "أنتم مدعوون",
    graduation: "أنتم مدعوون",
    eid: "عيد مبارك",
    iftar: "دعوة إفطار",
    diwali: "ديوالي سعيد",
    christmas: "عيد ميلاد مجيد",
    newyear: "سنة جديدة سعيدة",
    valentine: "عيد حب سعيد",
  },
  hi: {
    wedding: "आप आमंत्रित हैं",
    engagement: "आप आमंत्रित हैं",
    "save-the-date": "तारीख़ याद रखें",
    anniversary: "सालगिरह मुबारक",
    birthday: "जन्मदिन मुबारक",
    "baby-shower": "आप आमंत्रित हैं",
    graduation: "आप आमंत्रित हैं",
    eid: "ईद मुबारक",
    iftar: "इफ़्तार की दावत",
    diwali: "शुभ दीपावली",
    christmas: "मेरी क्रिसमस",
    newyear: "नव वर्ष की शुभकामनाएँ",
    valentine: "हैप्पी वैलेंटाइन",
  },
  ru: {
    wedding: "Приглашаем вас",
    engagement: "Приглашаем вас",
    "save-the-date": "Запомните дату",
    anniversary: "С годовщиной",
    birthday: "С днём рождения",
    "baby-shower": "Приглашаем вас",
    graduation: "Приглашаем вас",
    eid: "Ид Мубарак",
    iftar: "Приглашение на ифтар",
    diwali: "С Дивали",
    christmas: "С Рождеством",
    newyear: "С Новым годом",
    valentine: "С Днём святого Валентина",
  },
  uz: {
    wedding: "Toʻyga taklif",
    engagement: "Taklifnoma",
    "save-the-date": "Sanani eslab qoling",
    anniversary: "Nikoh kuni muborak",
    birthday: "Tugʻilgan kun muborak",
    "baby-shower": "Taklifnoma",
    graduation: "Taklifnoma",
    eid: "Hayit muborak",
    diwali: "Divali muborak",
    christmas: "Rojdestvo muborak",
    newyear: "Yangi yil muborak",
    valentine: "Sevishganlar kuni muborak",
  },
};

/** The fixed heading a design prints above the names, in the card's language. */
export function eyebrowFor(d: CardData, english: string): string {
  const lang = d.lang ?? "en";
  if (lang === "en") return english;
  return EYEBROWS[lang][d.occasion] ?? english;
}
