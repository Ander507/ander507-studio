// The greeting on the home page follows the visitor's country. next.config.ts sends "/" to a
// prebuilt /hi/<slug> page for these countries (Vercel's x-vercel-ip-country header), so the page
// stays static and never flashes the wrong word. Everyone else, and local dev, gets "Hi".
// Countries where English is the everyday language are left out on purpose. Preview one at /hi/<slug>.
export interface Greeting {
  slug: string;
  word: string;
  lang: string;
  countries: string[];
}

const RIGHT_TO_LEFT = ["ar", "fa", "he", "ur"];
export const directionOf = (g: Greeting) => (RIGHT_TO_LEFT.includes(g.lang) ? "rtl" : "ltr");
/** Joined scripts such as Arabic and Hindi break when their letters are squeezed together. */
export const isLatin = (g: Greeting) => /^[\p{Script=Latin}\s]+$/u.test(g.word);

export const GREETINGS: Greeting[] = [
  { slug: "hej", word: "Hej", lang: "da", countries: ["DK"] },
  { slug: "hej-sv", word: "Hej", lang: "sv", countries: ["SE", "AX"] },
  { slug: "hei", word: "Hei", lang: "nb", countries: ["NO", "SJ"] },
  { slug: "hei-fi", word: "Hei", lang: "fi", countries: ["FI"] },
  { slug: "hae", word: "Hæ", lang: "is", countries: ["IS"] },
  { slug: "aluu", word: "Aluu", lang: "kl", countries: ["GL"] },
  { slug: "bonjour", word: "Bonjour", lang: "fr", countries: ["FR", "MC", "BJ", "BF", "CD", "CG", "CI", "CM", "GA", "GN", "ML", "NE", "SN", "TG", "GF", "GP", "MQ", "NC", "PF", "PM", "RE", "WF", "YT", "BL", "MF"] },
  { slug: "bonjou", word: "Bonjou", lang: "ht", countries: ["HT"] },
  { slug: "hallo", word: "Hallo", lang: "de", countries: ["DE", "AT", "CH", "LI"] },
  { slug: "hallo-nl", word: "Hallo", lang: "nl", countries: ["NL", "BE", "SR"] },
  { slug: "moien", word: "Moien", lang: "lb", countries: ["LU"] },
  { slug: "hola", word: "Hola", lang: "es", countries: ["ES", "MX", "AR", "BO", "CL", "CO", "CR", "CU", "DO", "EC", "GQ", "GT", "HN", "NI", "PA", "PE", "PR", "PY", "SV", "UY", "VE"] },
  { slug: "hola-ca", word: "Hola", lang: "ca", countries: ["AD"] },
  { slug: "ola", word: "Olá", lang: "pt", countries: ["PT", "BR", "AO", "CV", "GW", "MZ", "ST"] },
  { slug: "ciao", word: "Ciao", lang: "it", countries: ["IT", "SM", "VA"] },
  { slug: "czesc", word: "Cześć", lang: "pl", countries: ["PL"] },
  { slug: "ahoj", word: "Ahoj", lang: "cs", countries: ["CZ"] },
  { slug: "ahoj-sk", word: "Ahoj", lang: "sk", countries: ["SK"] },
  { slug: "szia", word: "Szia", lang: "hu", countries: ["HU"] },
  { slug: "buna", word: "Bună", lang: "ro", countries: ["RO", "MD"] },
  { slug: "zivjo", word: "Živjo", lang: "sl", countries: ["SI"] },
  { slug: "bok", word: "Bok", lang: "hr", countries: ["HR"] },
  { slug: "zdravo", word: "Zdravo", lang: "sr-Latn", countries: ["RS", "BA", "ME"] },
  { slug: "zdravo-mk", word: "Здраво", lang: "mk", countries: ["MK"] },
  { slug: "zdravei", word: "Здравей", lang: "bg", countries: ["BG"] },
  { slug: "pershendetje", word: "Përshëndetje", lang: "sq", countries: ["AL", "XK"] },
  { slug: "geia", word: "Γεια", lang: "el", countries: ["GR", "CY"] },
  { slug: "tere", word: "Tere", lang: "et", countries: ["EE"] },
  { slug: "sveiki", word: "Sveiki", lang: "lv", countries: ["LV"] },
  { slug: "labas", word: "Labas", lang: "lt", countries: ["LT"] },
  { slug: "pryvit", word: "Привіт", lang: "uk", countries: ["UA"] },
  { slug: "privet", word: "Привет", lang: "ru", countries: ["RU"] },
  { slug: "pryvitanne", word: "Прывітанне", lang: "be", countries: ["BY"] },
  { slug: "merhaba", word: "Merhaba", lang: "tr", countries: ["TR"] },
  { slug: "gamarjoba", word: "გამარჯობა", lang: "ka", countries: ["GE"] },
  { slug: "barev", word: "Բարև", lang: "hy", countries: ["AM"] },
  { slug: "salam-az", word: "Salam", lang: "az", countries: ["AZ"] },
  { slug: "salem", word: "Сәлем", lang: "kk", countries: ["KZ"] },
  { slug: "salam-ky", word: "Салам", lang: "ky", countries: ["KG"] },
  { slug: "salom", word: "Salom", lang: "uz", countries: ["UZ"] },
  { slug: "salom-tg", word: "Салом", lang: "tg", countries: ["TJ"] },
  { slug: "salam-tk", word: "Salam", lang: "tk", countries: ["TM"] },
  { slug: "sain-uu", word: "Сайн уу", lang: "mn", countries: ["MN"] },
  { slug: "marhaba", word: "مرحبا", lang: "ar", countries: ["AE", "BH", "DZ", "EG", "IQ", "JO", "KW", "LB", "LY", "MA", "MR", "OM", "PS", "QA", "SA", "SD", "SY", "TN", "YE"] },
  { slug: "shalom", word: "שלום", lang: "he", countries: ["IL"] },
  { slug: "salam-fa", word: "سلام", lang: "fa", countries: ["IR", "AF"] },
  { slug: "salam-ur", word: "السلام علیکم", lang: "ur", countries: ["PK"] },
  { slug: "namaste", word: "नमस्ते", lang: "hi", countries: ["IN"] },
  { slug: "namaste-ne", word: "नमस्ते", lang: "ne", countries: ["NP"] },
  { slug: "hello-bn", word: "হ্যালো", lang: "bn", countries: ["BD"] },
  { slug: "ayubowan", word: "ආයුබෝවන්", lang: "si", countries: ["LK"] },
  { slug: "konnichiwa", word: "こんにちは", lang: "ja", countries: ["JP"] },
  { slug: "annyeong", word: "안녕하세요", lang: "ko", countries: ["KR"] },
  { slug: "nihao", word: "你好", lang: "zh-Hans", countries: ["CN"] },
  { slug: "nihao-hant", word: "你好", lang: "zh-Hant", countries: ["TW", "HK", "MO"] },
  { slug: "sawasdee", word: "สวัสดี", lang: "th", countries: ["TH"] },
  { slug: "xin-chao", word: "Xin chào", lang: "vi", countries: ["VN"] },
  { slug: "halo", word: "Halo", lang: "id", countries: ["ID"] },
  { slug: "hai", word: "Hai", lang: "ms", countries: ["MY", "BN"] },
  { slug: "kumusta", word: "Kumusta", lang: "fil", countries: ["PH"] },
  { slug: "suosdey", word: "សួស្តី", lang: "km", countries: ["KH"] },
  { slug: "sabaidee", word: "ສະບາຍດີ", lang: "lo", countries: ["LA"] },
  { slug: "mingalaba", word: "မင်္ဂလာပါ", lang: "my", countries: ["MM"] },
  { slug: "habari", word: "Habari", lang: "sw", countries: ["KE", "TZ"] },
  { slug: "selam", word: "ሰላም", lang: "am", countries: ["ET"] },
  { slug: "selam-ti", word: "ሰላም", lang: "ti", countries: ["ER"] },
  { slug: "muraho", word: "Muraho", lang: "rw", countries: ["RW"] },
  { slug: "salama", word: "Salama", lang: "mg", countries: ["MG"] },
  { slug: "kia-ora", word: "Kia ora", lang: "mi", countries: ["NZ"] },
  { slug: "talofa", word: "Talofa", lang: "sm", countries: ["WS", "AS"] },
  { slug: "bula", word: "Bula", lang: "fj", countries: ["FJ"] },
  { slug: "malo", word: "Mālō e lelei", lang: "to", countries: ["TO"] },
];
