const heroCaveImg = "/images/hero-cave-river.jpg";
const waterfallImg = "/images/atmosphere-waterfall.jpg";
const riverTerraceImg = "/images/atmosphere-river-terrace.jpg";
const khachapuriAsset = "/images/khachapuri-megrelian.webp";
const khinkaliAsset = "/images/khinkali-platter.webp";
const mtsvadiAsset = "/images/mtsvadi-feast.webp";
const diningHallAsset = "/images/dining-hall-beams.webp";
const exteriorAsset = "/images/magnolia-exterior.jpg";
const caveRoomAsset = "/images/cave-dining-room.jpg";
const lobianiAsset = "/images/lobiani-flatbread.jpg";
const adjaruliAsset = "/images/adjaruli-khachapuri.jpg";

export const RESTAURANT_INFO = {
  name: "Georgian Cuisine Magnolia",
  shortName: "Magnolia",
  georgianName: "ქართული სამზარეულო მაგნოლია",
  tagline: "Where Ancient Stone Meets Georgian Soul",
  address: "1 Galaktion Tabidze St, Kutaisi 4600",
  cityCountry: "Kutaisi 4600, Imereti, Georgia",
  landmark: "On the bank of the Rioni River, steps from the historic Red Bridge",
  hoursLabel: "Daily 9:00 AM – 11:30 PM",
  openHour: 9,
  openMinute: 0,
  closeHour: 23,
  closeMinute: 30,
  phoneDisplay: "+995 514 77 88 77",
  phoneHref: "tel:+995514778877",
  rating: 4.5,
  coordinates: { lat: 42.2715367, lng: 42.6986805 },
  googleMapsUrl:
    "https://www.google.com/maps/place/Georgian+cuisine+Magnolia/@42.2715367,42.6986805,17z/data=!3m1!4b1!4m6!3m5!1s0x405c8d9301038bf3:0x608a13dda1234aff!8m2!3d42.2715367!4d42.6986805!16s%2Fg%2F11ht2sh252",
  googleEmbedUrl:
    "https://maps.google.com/maps?q=42.2715367%2C42.6986805&z=17&output=embed",
} as const;

export const NAV_SECTIONS = [
  { id: "home", label: "Home" },
  { id: "atmosphere", label: "Atmosphere" },
  { id: "menu", label: "Menu" },
  { id: "gallery", label: "Gallery" },
  { id: "visit", label: "Visit Us" },
] as const;

export type SectionId = (typeof NAV_SECTIONS)[number]["id"];

export const HERO_DEFAULT_IMAGE = heroCaveImg;

export interface AtmosphereFeature {
  id: string;
  slotId: string;
  subtitle: string;
  title: string;
  description: string;
  detail: string;
  image: string;
  shimmer?: boolean;
}

export const ATMOSPHERE_FEATURES: readonly AtmosphereFeature[] = [
  {
    id: "cave",
    slotId: "atmosphere-cave",
    subtitle: "Carved Basalt Sanctuary",
    title: "The Stone Cave Dining Room",
    description:
      "Sculpted rock ceilings, brick arch niches, and hand-carved relief walls cocoon each table in cool stone acoustics and warm amber firelight.",
    detail: "Intimate candlelit alcoves",
    image: caveRoomAsset,
  },
  {
    id: "waterfalls",
    slotId: "atmosphere-waterfall",
    subtitle: "Living Water & Firelight",
    title: "Indoor Cave Waterfalls",
    description:
      "Natural stone cascades weave softly down rugged cave walls, catching golden lantern light and filling the dining room with tranquil mountain ambiance.",
    detail: "Illuminated basalt cascades",
    image: waterfallImg,
    shimmer: true,
  },
  {
    id: "terrace",
    slotId: "atmosphere-terrace",
    subtitle: "Overlooking the Rioni",
    title: "Rioni River Terrace",
    description:
      "Step onto our open-air wooden balconies suspended above Kutaisi's storied river, watching twilight settle over historic stone embankments.",
    detail: "Panoramic riverside seating",
    image: riverTerraceImg,
    shimmer: true,
  },
  {
    id: "hall",
    slotId: "atmosphere-hall",
    subtitle: "Supra & Evening Polyphony",
    title: "Carved Walnut Hall & Live Music",
    description:
      "Beneath massive hand-hewn timber beams, evening feasts come alive with traditional Georgian melodies, toasts, and generous Imeretian hospitality.",
    detail: "Live music nights & family feasts",
    image: diningHallAsset,
  },
];

export type MenuCategoryId =
  | "imeretian-mingrelian"
  | "khachapuri-bakery"
  | "khinkali-grills"
  | "wines-chacha";

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  shortLabel: string;
  blurb: string;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  georgian: string;
  description: string;
  priceGel: number;
  unit?: string;
  signature?: string;
  image?: string;
}

export const MENU_CATEGORIES: readonly MenuCategory[] = [
  {
    id: "imeretian-mingrelian",
    label: "Imeretian & Mingrelian Classics",
    shortLabel: "Classics",
    blurb: "Slow-simmered clay ketsi dishes, fragrant wild herbs, and toasted walnut sauces.",
  },
  {
    id: "khachapuri-bakery",
    label: "Khachapuri & Bakery",
    shortLabel: "Khachapuri",
    blurb: "Stone-oven Georgian breads filled with melting Sulguni, Imeretian cheese, and spiced beans.",
  },
  {
    id: "khinkali-grills",
    label: "Khinkali & Grills",
    shortLabel: "Khinkali & Grills",
    blurb: "Hand-pleated broth dumplings and grapevine-ember Mtsvadi served straight off the skewer.",
  },
  {
    id: "wines-chacha",
    label: "Georgian Wines & Chacha",
    shortLabel: "Wines & Chacha",
    blurb: "8,000 years of Qvevri winemaking — deep Kakhetian Saperavi, Imeretian amber, and grape spirit.",
  },
];

export const MENU_ITEMS: readonly MenuItem[] = [
  {
    id: "lamb-chakapuli",
    category: "imeretian-mingrelian",
    name: "Lamb Chakapuli",
    georgian: "ჩაქაფული",
    description:
      "Tender spring lamb braised in crisp dry white wine with wild tarragon, sour tkemali plums, spring scallions, and fresh coriander.",
    priceGel: 32,
    signature: "House Signature",
  },
  {
    id: "kuchmachi-walnut",
    category: "imeretian-mingrelian",
    name: "Kuchmachi with Walnut",
    georgian: "კუჭმაჭი ნიგვზით",
    description:
      "Traditional Imeretian delicacy folded into velvety crushed walnut, garlic, marigold, blue fenugreek, and ruby pomegranate arils.",
    priceGel: 24,
    signature: "Imeretian Classic",
  },
  {
    id: "green-chemkva",
    category: "imeretian-mingrelian",
    name: "Green Chemkva",
    georgian: "მწვანე ჩემქვა",
    description:
      "Savory western Georgian specialty simmered in vibrant fresh herb, green adjika, and aromatic mountain spice emulsion.",
    priceGel: 22,
    signature: "Chef's Specialty",
  },
  {
    id: "ojakhuri",
    category: "imeretian-mingrelian",
    name: "Clay-Pot Ojakhuri",
    georgian: "ოჯახური კეცზე",
    description:
      "Sizzling roasted pork and crisp golden potatoes tossed with caramelized onions, garlic, and pomegranate in a red clay ketsi.",
    priceGel: 26,
  },
  {
    id: "shkmeruli",
    category: "imeretian-mingrelian",
    name: "Racha Shkmeruli",
    georgian: "შქმერული",
    description:
      "Crisp pan-roasted village chicken bathed in a fragrant bubbling sauce of roasted garlic, warm milk, and clarified butter.",
    priceGel: 29,
  },
  {
    id: "pkhali-trio",
    category: "imeretian-mingrelian",
    name: "Imeretian Pkhali & Badrijani",
    georgian: "ფხალის ასორტი",
    description:
      "Spinach, roasted beet, and charred eggplant rolls stuffed with spiced walnut paste, fresh herbs, and jewel-like pomegranate.",
    priceGel: 19,
  },
  {
    id: "megrelian-khachapuri",
    category: "khachapuri-bakery",
    name: "Megrelian Khachapuri",
    georgian: "მეგრული ხაჭაპური",
    description:
      "Blistered golden hearth bread stuffed with young Imeretian cheese and crowned with a bubbling crust of melted Sulguni.",
    priceGel: 24,
    signature: "Most Loved",
    image: khachapuriAsset,
  },
  {
    id: "adjaruli-khachapuri",
    category: "khachapuri-bakery",
    name: "Adjaruli Khachapuri",
    georgian: "აჭარული ხაჭაპური",
    description:
      "Hand-shaped bread boat brimming with molten farm cheeses, finished tableside with a rich village egg yolk and melting butter.",
    priceGel: 22,
    image: adjaruliAsset,
  },
  {
    id: "racha-lobiani",
    category: "khachapuri-bakery",
    name: "Stone-Baked Lobiani",
    georgian: "ლობიანი",
    description:
      "Crisp, pillowy flatbread filled with slow-mashed red kidney beans seasoned with summer savory, black pepper, and caramelized onion.",
    priceGel: 18,
    image: lobianiAsset,
  },
  {
    id: "imeretian-khachapuri",
    category: "khachapuri-bakery",
    name: "Imeretian Khachapuri",
    georgian: "იმერული ხაჭაპური",
    description:
      "Kutaisi's timeless circular cheese pie — thin, tender dough enclosing fresh lightly salted Imeretian cheese.",
    priceGel: 19,
  },
  {
    id: "mchadi-chvishtari",
    category: "khachapuri-bakery",
    name: "Clay-Baked Mchadi & Chvishtari",
    georgian: "მჭადი და ჭვიშტარი",
    description:
      "Heirloom stone-ground cornmeal cakes baked on clay leaves, offered classic or folded generously with melting Sulguni cheese.",
    priceGel: 12,
  },
  {
    id: "kalakuri-khinkali",
    category: "khinkali-grills",
    name: "Handmade Kalakuri Khinkali",
    georgian: "ქალაქური ხინკალი",
    description:
      "Six silky, hand-pleated dumplings filled with seasoned beef, pork, fresh mountain herbs, and rich aromatic broth.",
    priceGel: 18,
    unit: "6 pcs",
    signature: "House Signature",
    image: khinkaliAsset,
  },
  {
    id: "pork-mtsvadi",
    category: "khinkali-grills",
    name: "Vine-Ember Pork Mtsvadi",
    georgian: "ღორის მწვადი",
    description:
      "Char-grilled Georgian skewers roasted over dried grapevine coals, crowned with crisp white onion rings, herbs, and pomegranate.",
    priceGel: 28,
    signature: "Open Fire",
    image: mtsvadiAsset,
  },
  {
    id: "veal-mtsvadi",
    category: "khinkali-grills",
    name: "Tender Veal Mtsvadi",
    georgian: "ხბოს მწვადი",
    description:
      "Juicy marinated veal loin seared over live embers and served on carved timber with house tkemali plum sauce.",
    priceGel: 34,
  },
  {
    id: "chicken-kebab",
    category: "khinkali-grills",
    name: "Imeretian Spiced Chicken Kebab",
    georgian: "ქათმის ქაბაბი",
    description:
      "Minced free-range chicken seasoned with barberry, cilantro, and smoked paprika, wrapped in warm lavash with sumac onions.",
    priceGel: 24,
  },
  {
    id: "cheese-khinkali",
    category: "khinkali-grills",
    name: "Sulguni & Mint Khinkali",
    georgian: "ყველის ხინკალი",
    description:
      "Six delicate vegetarian dumplings filled with creamy melted Sulguni, nadughi curd, and crushed mountain mint.",
    priceGel: 16,
    unit: "6 pcs",
  },
  {
    id: "qvevri-saperavi",
    category: "wines-chacha",
    name: "Qvevri Saperavi Reserve",
    georgian: "ქვევრის საფერავი",
    description:
      "Inky, full-bodied Kakhetian dry red fermented underground in beeswax-lined clay Qvevri; notes of black cherry, smoke, and blackberry.",
    priceGel: 18,
    unit: "glass · 78 GEL btl",
    signature: "Cellar Reserve",
  },
  {
    id: "imeretian-krakhuna",
    category: "wines-chacha",
    name: "Imeretian Krakhuna Amber",
    georgian: "კრახუნა ქარვისფერი",
    description:
      "Golden-amber local Imeretian skin-contact wine with toasted apricot, honeyed quince, and velvety walnut tannins.",
    priceGel: 16,
    unit: "glass · 68 GEL btl",
    signature: "Local Terroir",
  },
  {
    id: "tsolikouri-dry",
    category: "wines-chacha",
    name: "Sviri Tsolikouri White",
    georgian: "ცოლიკოური",
    description:
      "Crisp, mineral western Georgian white offering bright citrus blossom, green pear, and vibrant Rioni valley freshness.",
    priceGel: 15,
    unit: "glass · 64 GEL btl",
  },
  {
    id: "kindzmarauli",
    category: "wines-chacha",
    name: "Kindzmarauli Semi-Sweet",
    georgian: "ქინძმარაული",
    description:
      "Naturally semi-sweet Alazani Valley Saperavi bursting with ripe dark plum, wild berry jam, and a silky velvet finish.",
    priceGel: 17,
    unit: "glass · 72 GEL btl",
  },
  {
    id: "oak-chacha",
    category: "wines-chacha",
    name: "Oak-Aged Georgian Chacha",
    georgian: "მუხის ჭაჭა",
    description:
      "Small-batch double-distilled grape pomace spirit rested in Caucasian oak barrels for a warm, honeyed finish.",
    priceGel: 12,
    unit: "50 ml",
  },
  {
    id: "lagidze-water",
    category: "wines-chacha",
    name: "Traditional Lagidze Water",
    georgian: "ლაღიძის წყალი",
    description:
      "Beloved Georgian sparkling botanical sodas crafted with natural tarragon, pear, or creamy chocolate syrups.",
    priceGel: 9,
    unit: "glass",
  },
];

export interface GalleryPhoto {
  id: string;
  slotId: string;
  title: string;
  caption: string;
  category: "cave-river" | "feasts";
  image: string;
  aspectClass: string;
}

export const GALLERY_PHOTOS: readonly GalleryPhoto[] = [
  {
    id: "gal-hero-cave",
    slotId: "gallery-cave-arch",
    title: "Twilight Arches Over the Rioni",
    caption: "Candlelit stone arches opening directly onto the Rioni River valley at dusk.",
    category: "cave-river",
    image: heroCaveImg,
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "gal-khachapuri",
    slotId: "gallery-khachapuri",
    title: "Golden Megrelian Khachapuri",
    caption: "Fresh from the hearth on dark carved timber, blistered with bubbling Sulguni.",
    category: "feasts",
    image: khachapuriAsset,
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "gal-timber-hall",
    slotId: "gallery-timber-hall",
    title: "The Hand-Hewn Timber Hall",
    caption: "Rustic carved beams, stone walls, and Magnolia's traditional chokha host.",
    category: "cave-river",
    image: diningHallAsset,
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "gal-waterfall",
    slotId: "gallery-waterfall",
    title: "Indoor Basalt Waterfall",
    caption: "Warm amber uplights glistening over our cascading cave rock wall.",
    category: "cave-river",
    image: waterfallImg,
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "gal-mtsvadi",
    slotId: "gallery-mtsvadi",
    title: "Grapevine-Ember Mtsvadi Feast",
    caption: "Char-grilled skewers with onions & pomegranate alongside clay-baked Mchadi.",
    category: "feasts",
    image: mtsvadiAsset,
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "gal-khinkali",
    slotId: "gallery-khinkali",
    title: "Hand-Pleated Kalakuri Khinkali",
    caption: "Steaming broth-filled Georgian dumplings served on matte stone ceramic.",
    category: "feasts",
    image: khinkaliAsset,
    aspectClass: "aspect-square",
  },
  {
    id: "gal-terrace",
    slotId: "gallery-terrace",
    title: "Rioni River Lantern Balcony",
    caption: "Saperavi wine poured beside carved timber eaves overlooking illuminated Kutaisi.",
    category: "cave-river",
    image: riverTerraceImg,
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "gal-real-cave",
    slotId: "gallery-real-cave",
    title: "Inside Magnolia's Rock Cave",
    caption: "Original sculpted rock ceilings, brick arches, and vine stone reliefs.",
    category: "cave-river",
    image: caveRoomAsset,
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "gal-exterior",
    slotId: "gallery-exterior",
    title: "Magnolia Entrance on Tabidze St",
    caption: "Our illuminated courtyard entrance and turquoise wooden staircases in Kutaisi.",
    category: "cave-river",
    image: exteriorAsset,
    aspectClass: "aspect-square",
  },
  {
    id: "gal-lobiani",
    slotId: "gallery-lobiani",
    title: "Hearth-Baked Lobiani & Adjaruli",
    caption: "Golden Racha spiced bean flatbread served warm on a carved wooden board.",
    category: "feasts",
    image: lobianiAsset,
    aspectClass: "aspect-square",
  },
];

/**
 * Evaluates whether Georgian Cuisine Magnolia is currently open in Kutaisi local time (UTC+4).
 * Open daily from 09:00 through 23:30 (inclusive of 09:00, exclusive of 23:30).
 */
export function isMagnoliaOpenAt(now: Date = new Date()): boolean {
  const kutaisiOffsetMinutes = 4 * 60;
  const utcMinutes = now.getUTCHours() * 60 + now.getUTCMinutes();
  const localMinutes = (utcMinutes + kutaisiOffsetMinutes) % (24 * 60);
  const openMinutes = RESTAURANT_INFO.openHour * 60 + RESTAURANT_INFO.openMinute;
  const closeMinutes = RESTAURANT_INFO.closeHour * 60 + RESTAURANT_INFO.closeMinute;
  return localMinutes >= openMinutes && localMinutes < closeMinutes;
}