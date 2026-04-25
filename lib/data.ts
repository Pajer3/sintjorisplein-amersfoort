export type Shop = {
  slug: string;
  name: string;
  category: ShopCategory;
  image: string;
  short: string;
};

export type ShopCategory = "fashion" | "kindermode" | "beauty" | "food";

export const CATEGORIES: { slug: ShopCategory; name: string; tagline: string }[] = [
  { slug: "fashion", name: "Mode", tagline: "Dames- & herenmode" },
  { slug: "kindermode", name: "Kindermode", tagline: "Voor de allerkleinsten" },
  { slug: "beauty", name: "Beauty & Lifestyle", tagline: "Verzorging en wonen" },
  { slug: "food", name: "Eten & Drinken", tagline: "Lunch, koffie, dineren" },
];

export const SHOPS: Shop[] = [
  // FASHION — using cinematic Pexels stock for premium feel
  { slug: "ca-amersfoort", name: "C&A", category: "fashion", image: "/assets/pexels/fashion.jpg", short: "Mode voor het hele gezin." },
  { slug: "hm-amersfoort", name: "H&M", category: "fashion", image: "/assets/pexels/fashion-3.jpg", short: "Hedendaagse mode, slimme prijzen." },
  { slug: "jed-mode-amersfoort", name: "Jed Mode", category: "fashion", image: "/assets/pexels/fashion-4.jpg", short: "Mode-ervaring sinds generaties." },
  { slug: "juicy", name: "Juicy", category: "fashion", image: "/assets/pexels/fashion-2.jpg", short: "Trendy, kleurig en eigenwijs." },
  { slug: "mango-amersfoort", name: "Mango", category: "fashion", image: "/assets/pexels/fashion-3.jpg", short: "Spaanse stijl, internationale flair." },
  { slug: "open32-amersfoort", name: "Open32", category: "fashion", image: "/assets/pexels/fashion.jpg", short: "Casual mode in Amersfoort." },
  { slug: "sissyboy-amersfoort", name: "Sissy-Boy", category: "fashion", image: "/assets/pexels/fashion-2.jpg", short: "Eigenzinnige stijl voor jong & oud." },
  { slug: "the-sting-amersfoort", name: "The Sting", category: "fashion", image: "/assets/pexels/fashion-4.jpg", short: "Streetwise mode-merk." },
  { slug: "van-uffelen-amersfoort", name: "van Uffelen", category: "fashion", image: "/assets/pexels/fashion-4.jpg", short: "Klassiek herenmode, persoonlijk advies." },

  // KINDERMODE
  { slug: "ca-kids", name: "C&A Kids", category: "kindermode", image: "/assets/pexels/fashion-5.jpg", short: "Betaalbare kindermode." },

  // BEAUTY & LIFESTYLE
  { slug: "vanharen-amersfoort", name: "vanHaren", category: "beauty", image: "/assets/pexels/shoes.jpg", short: "Schoenen voor elke gelegenheid." },
  { slug: "intertoys", name: "Intertoys", category: "beauty", image: "/assets/pexels/toys.jpg", short: "De grootste speelgoedwinkel van Amersfoort." },
  { slug: "parfumbar-amersfoort", name: "ParfumBar", category: "beauty", image: "/assets/pexels/beauty.jpg", short: "Een nis aan parfumkennis." },
  { slug: "siebel-juweliers-amersfoort", name: "Siebel Juweliers", category: "beauty", image: "/assets/pexels/beauty-4.jpg", short: "Sieraden, horloges, persoonlijk advies." },
  { slug: "vits-en-mins-amersfoort", name: "Vits en Mins", category: "beauty", image: "/assets/pexels/beauty-3.jpg", short: "Wonen & accessoires in eigen stijl." },
  { slug: "scapino-amersfoort", name: "Scapino", category: "beauty", image: "/assets/pexels/shoes.jpg", short: "Sportief én betaalbaar." },

  // FOOD
  { slug: "cribs-brasserie-amersfoort", name: "Cribs Brasserie", category: "food", image: "/assets/pexels/food-2.jpg", short: "All-day brasserie voor lokale fans." },
  { slug: "coco-sebas", name: "Coco & Sebas", category: "food", image: "/assets/pexels/food-5.jpg", short: "Koffie, lunch & een snel hapje." },
  { slug: "johnnys-burger-amersfoort", name: "Johnny's Burger", category: "food", image: "/assets/pexels/food-3.jpg", short: "Burgers met grilstreepjes en attitude." },
  { slug: "little-italy-amersfoort", name: "Little Italy", category: "food", image: "/assets/pexels/food-4.jpg", short: "Authentieke pasta en pizza." },
  { slug: "wok-to-go-amersfoort", name: "Wok to Go", category: "food", image: "/assets/pexels/food-1.jpg", short: "Wok-noodles voor onderweg." },
];

export const PLEIN = {
  name: "Sint Jorisplein",
  city: "Amersfoort",
  email: "info@sint-jorisplein.nl",
  facebook: "https://facebook.com/sintjorisplein",
  about:
    "Het bruisende winkelplein in het hart van Amersfoort. 22 winkels, restaurants en café's onder één dak — overdekt, kindvriendelijk en altijd levendig.",
};

export const HOURS = [
  { day: "Maandag", label: "11:00 — 18:00" },
  { day: "Dinsdag", label: "10:00 — 18:00" },
  { day: "Woensdag", label: "10:00 — 18:00" },
  { day: "Donderdag", label: "10:00 — 21:00", featured: true },
  { day: "Vrijdag", label: "10:00 — 18:00" },
  { day: "Zaterdag", label: "10:00 — 18:00" },
  { day: "Zondag", label: "12:00 — 17:00" },
];

export const EVENTS = [
  {
    date: "16 mei",
    title: "Modeshow Lente/Zomer 2026",
    intro: "Live modeshow met collecties van Mango, Sissy-Boy en Jed Mode.",
    image: "/assets/pexels/fashion-3.jpg",
  },
  {
    date: "8 juni",
    title: "Buitenlunch op het plein",
    intro: "Lange tafel onder de bomen met gerechten van alle horeca-zaken.",
    image: "/assets/pexels/food-2.jpg",
  },
  {
    date: "5 sept",
    title: "Kids Sport Festival",
    intro: "Sportclinics, schminken en gratis kindermode-photoshoot.",
    image: "/assets/pexels/fashion-5.jpg",
  },
];

export const CITY_TIPS = [
  {
    title: "De Hof",
    text: "Het oude marktplein, twee minuten lopen — perfect voor terrasje na het shoppen.",
    image: "/assets/pexels/walk-2.jpg",
  },
  {
    title: "Krommestraat",
    text: "De gezelligste straat van de binnenstad, vol independents en vintage.",
    image: "/assets/pexels/walk-3.jpg",
  },
  {
    title: "Kamp & Zuidsingel",
    text: "Wandel langs de stadsmuur en oude grachten van Amersfoort.",
    image: "/assets/pexels/walk-1.jpg",
  },
];
