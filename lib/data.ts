/*
 * بيانات الموقع — عدّل هذه القيم فقط، وباقي الصفحة يتحدّث تلقائياً
 * Site data. Every section reads from this file. Texts are bilingual: { ar, en }.
 *
 * Values marked PLACEHOLDER were not in the client's original HTML file and must be
 * replaced with real ones before launch (see README).
 */

export type Lang = "ar" | "en";
export const LANGS: Lang[] = ["ar", "en"];
export type L = { ar: string; en: string };
export const tx = (v: L, lang: Lang) => v[lang];

/* ---------- brand & contact ---------- */

export const BRAND = {
  name: { ar: "وسم العقارية", en: "Wasm Real Estate" },
  project: { ar: "شط", en: "Shatt" },
  about: {
    ar: "من قلب جدة تنطلق وَسم بعقلية تنظر إلى التطوير العقاري باعتباره فرصة لإعادة تخيّل ما يمكن أن تكون عليه الأماكن.",
    en: "Born in the heart of Jeddah, Wasm sees real estate development as a chance to reimagine what places can be.",
  },
};

export const SITE = {
  /** رقم الاتصال الرئيسي (بالصيغة الدولية بدون +) */
  phone: "966573736873",
  /** رقم واتساب / الرقم الثاني */
  whatsapp: "966508876337",
  /** PLACEHOLDER: not in the original file. Leave empty to hide the email row. */
  email: "",
  /** مقر شركة وسم العقارية */
  office: {
    address: {
      ar: "جدة، طريق الملك عبدالله بن عبدالعزيز، برج الزقزوق للأعمال، الدور السادس مكتب 602",
      en: "Jeddah, King Abdullah bin Abdulaziz Road, Al-Zaqzouq Business Tower, 6th Floor, Office 602",
    },
    mapUrl: "https://maps.app.goo.gl/kyhp2Ni9JrcUDBb16?g_st=iw",
  },
  /** موقع مشروع شط */
  site: {
    address: {
      ar: "حي الياقوت، مخطط الثروات، أبحر الشمالية، جدة",
      en: "Al-Yaqout District, Al-Tharawat Sub-division, North Obhur, Jeddah",
    },
    mapUrl: "https://maps.app.goo.gl/hbHA1E484td7wwD37?g_st=ic",
  },
  /** رخصة الإعلان العقاري (فال) — PLACEHOLDER */
  fal: "————",
  /** ترخيص البيع على الخارطة (وافي) — PLACEHOLDER */
  wafi: "————",
  /** أضف روابط الحسابات هنا — empty links render as disabled icons */
  /**
   * Handle: wasm_estate. Facebook usernames cannot contain "_", so its link stays empty
   * (shown as "coming soon") until the client confirms the page's exact address.
   */
  social: {
    facebook: "",
    x: "https://x.com/wasm_estate",
    instagram: "https://www.instagram.com/wasm_estate/",
    snapchat: "https://www.snapchat.com/add/wasm_estate",
    tiktok: "https://www.tiktok.com/@wasm_estate",
  } as Record<SocialKey, string>,

  /** رابط الجولة الافتراضية 360° */
  tourUrl:
    "https://krpano.com/releases/1.24/viewer/krpano.html?xml=examples/depthmap/gravina-apartment-tour/main.xml",
  /** true only while the statuses below are sample data */
  sampleStatus: false,
  /**
   * Unit status from the client's floor-status chart (متاح = available, محجوز = reserved, مباع = sold).
   * "pending" (قيد الحجز) is for a booking still being completed or its payment verified (see the terms page).
   * Any unit not listed is available. Floors 1–4: unit n is model A..G (101 = 1A … 407 = 4G); roofs are 501–504.
   */
  sold: [202, 302, 402, 403, 404, 406],
  reserved: [201, 303, 304, 306],
  pending: [] as number[],
};

/** Contact page with the "Register interest" tab open: the target of every register-interest CTA. */
export const INTEREST_PATH = "/contact?tab=1#book";

export type SocialKey = "facebook" | "x" | "instagram" | "snapchat" | "tiktok";

export function fmtPhone(n: string): string {
  // 9665XXXXXXXX -> +966 5X XXX XXXX
  const m = n.match(/^966(\d{2})(\d{3})(\d{4})$/);
  return m ? `+966 ${m[1]} ${m[2]} ${m[3]}` : "+" + n;
}

export function waUrl(text: string): string {
  return "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(text);
}

/* ---------- images (swap any path to replace a photo) ---------- */

export const IMG = {
  front: "/images/renders/building-front.webp",
  angle: "/images/renders/building-angle.webp",
  kitchen: "/videos/project-wide-poster.jpg",
  living: "/videos/project-vertical-poster.jpg",
  floor: "/images/plans/typical-floor.jpg",
  roofs: "/images/plans/roofs-overview.jpg",
  map: "/images/location-map.jpg",
  logo: "/images/brand/wasm-logo-footer.png",
  /** Same logo without its English line (the file misspells it); use through components/BrandLockup. */
  logoMark: "/images/brand/wasm-logo-mark.png",
  symbol: "/images/brand/wasm-symbol.png",
  wordmark: "/images/brand/wasm-wordmark.png",
  shattLogo: "/images/brand/shatt-logo.png",
  pattern: "/images/brand/roshan-pattern.png",
};

/* ---------- models ---------- */

export type TypeKey = "A" | "B" | "C" | "D" | "E" | "F" | "G";
export type RoofKey = "R1" | "R2" | "R3" | "R4";
export type ModelKey = TypeKey | RoofKey;
export type Kind = "studio" | "2br" | "3br" | "roof";

export const KIND_LABEL: Record<Kind, L> = {
  studio: { ar: "استوديو", en: "Studio" },
  "2br": { ar: "غرفتان", en: "2 rooms" },
  "3br": { ar: "ثلاث غرف", en: "3 rooms" },
  roof: { ar: "روف بسطح خاص", en: "Roof home" },
};

const F = {
  corner: { ar: "على شارعين", en: "Corner, two streets" },
  west: { ar: "غربية على شارع", en: "West, street-facing" },
  north: { ar: "شمالية على شارع", en: "North, street-facing" },
  inner: { ar: "داخلية", en: "Internal" },
  nw: { ar: "شمالية غربية على شارع", en: "North-west, street-facing" },
};

/** Room icons from the client's original HTML (public/images/icons/rooms), mapped as its roomIcon() did. */
export type RoomIcon = "sofa" | "bed" | "bath" | "kitchen" | "buffet" | "balcony";
export const roomIconUrl = (i: RoomIcon) => `/images/icons/rooms/${i}.png`;
export type Room = L & { icon: RoomIcon };

const R: Record<string, Room> = {
  living: { ar: "صالة", en: "Living room", icon: "sofa" },
  kitchen: { ar: "مطبخ", en: "Kitchen", icon: "kitchen" },
  majlis: { ar: "مجلس رجال", en: "Majlis", icon: "sofa" },
  master: { ar: "غرفة ماستر", en: "Master bedroom", icon: "bed" },
  bed: { ar: "غرفة نوم", en: "Bedroom", icon: "bed" },
  beds2: { ar: "2 غرفة نوم", en: "2 bedrooms", icon: "bed" },
  balcony: { ar: "بلكون", en: "Balcony", icon: "balcony" },
  bath: { ar: "دورة مياه", en: "Bathroom", icon: "bath" },
  baths3: { ar: "3 دورات مياه", en: "3 bathrooms", icon: "bath" },
  pantry: { ar: "بوفيه", en: "Pantry", icon: "buffet" },
  terrace: { ar: "سطح", en: "Private terrace", icon: "balcony" },
};

export type Model = {
  key: ModelKey;
  name: L;
  kind: Kind;
  area: number;
  built?: number;
  terrace?: number;
  price: number;
  facade: L;
  rooms: Room[];
  plan: string;
  planW: number;
  planH: number;
};

const big = [R.living, R.kitchen, R.majlis, R.master, R.bed, R.balcony, R.baths3];
const roofRooms = [R.living, R.kitchen, R.majlis, R.master, R.bed, R.terrace, R.baths3];

export const MODELS: Model[] = [
  { key: "A", name: { ar: "نموذج A", en: "Model A" }, kind: "3br", area: 131, price: 460000, facade: F.corner, rooms: big, plan: "/images/plans/model-a.jpg", planW: 820, planH: 508 },
  { key: "B", name: { ar: "نموذج B", en: "Model B" }, kind: "studio", area: 58, price: 225000, facade: F.west, rooms: [R.living, R.bath, R.balcony, R.pantry, R.bed], plan: "/images/plans/model-b.jpg", planW: 820, planH: 588 },
  { key: "C", name: { ar: "نموذج C", en: "Model C" }, kind: "studio", area: 58, price: 225000, facade: F.west, rooms: [R.living, R.bath, R.balcony, R.pantry, R.bed], plan: "/images/plans/model-c.jpg", planW: 820, planH: 592 },
  { key: "D", name: { ar: "نموذج D", en: "Model D" }, kind: "2br", area: 89, price: 319000, facade: F.west, rooms: [R.living, R.bath, R.pantry, R.beds2], plan: "/images/plans/model-d.jpg", planW: 820, planH: 450 },
  { key: "E", name: { ar: "نموذج E", en: "Model E" }, kind: "3br", area: 130, price: 435000, facade: F.north, rooms: big, plan: "/images/plans/model-e.jpg", planW: 820, planH: 885 },
  { key: "F", name: { ar: "نموذج F", en: "Model F" }, kind: "studio", area: 70, price: 210000, facade: F.inner, rooms: [R.living, R.bath, R.bed, R.pantry], plan: "/images/plans/model-f.jpg", planW: 820, planH: 541 },
  { key: "G", name: { ar: "نموذج G", en: "Model G" }, kind: "2br", area: 89, price: 299000, facade: F.inner, rooms: [R.living, R.bath, R.beds2, R.pantry], plan: "/images/plans/model-g.jpg", planW: 820, planH: 547 },
  { key: "R1", name: { ar: "روف 1", en: "Roof 1" }, kind: "roof", area: 139, built: 105, terrace: 34, price: 480000, facade: F.inner, rooms: roofRooms, plan: "/images/plans/roof-1.jpg", planW: 800, planH: 950 },
  { key: "R2", name: { ar: "روف 2", en: "Roof 2" }, kind: "roof", area: 159, built: 110, terrace: 49, price: 540000, facade: F.north, rooms: roofRooms, plan: "/images/plans/roof-2.jpg", planW: 1000, planH: 871 },
  { key: "R3", name: { ar: "روف 3", en: "Roof 3" }, kind: "roof", area: 180, built: 100, terrace: 80, price: 640000, facade: F.nw, rooms: roofRooms, plan: "/images/plans/roof-3.jpg", planW: 790, planH: 1000 },
  { key: "R4", name: { ar: "روف 4", en: "Roof 4" }, kind: "roof", area: 159, built: 110, terrace: 49, price: 540000, facade: F.north, rooms: roofRooms, plan: "/images/plans/roof-4.jpg", planW: 1000, planH: 661 },
];

export const modelByKey = (k: ModelKey) => MODELS.find((m) => m.key === k)!;

/** URL slug of a layout: model-a … model-g, roof-1 … roof-4 */
export const modelSlug = (m: Model) => (m.kind === "roof" ? "roof-" + m.key.slice(1) : "model-" + m.key.toLowerCase());
export const modelBySlug = (slug: string) => MODELS.find((m) => modelSlug(m) === slug);

export const MIN_AREA = 58;
export const MAX_AREA = 180;

/* ---------- numbers that read correctly in both directions ---------- */

/** "131 م²" / "131 m²" */
export const sqm = (n: number, lang: Lang) => `${n} ${lang === "ar" ? "م²" : "m²"}`;

/**
 * A numeric range. Arabic uses words ("58 إلى 180") so it reads right-to-left without the bidi algorithm
 * flipping a bare "58–180" into "180–58"; English keeps the en dash.
 */
export const range = (a: number | string, b: number | string, lang: Lang) => (lang === "ar" ? `${a} إلى ${b}` : `${a}–${b}`);

export function money(n: number, lang: Lang): string {
  const s = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return lang === "ar" ? s + " ر.س" : "SAR " + s;
}

/* ---------- units ---------- */

/** متاحة / قيد الحجز / مباعة */
export type UnitStatus = "available" | "pending" | "reserved" | "sold";
export const UNIT_STATUSES: UnitStatus[] = ["available", "pending", "reserved", "sold"];
export type Unit = { id: number; floor: number; n: number; status: UnitStatus; model: ModelKey | null };

const TYPE_ORDER: TypeKey[] = ["A", "B", "C", "D", "E", "F", "G"];
const ROOF_ORDER: RoofKey[] = ["R1", "R2", "R3", "R4"];

export const UNITS: Unit[] = (
  [
    [1, 7],
    [2, 7],
    [3, 7],
    [4, 7],
    [5, 4],
  ] as const
).flatMap(([floor, count]) =>
  Array.from({ length: count }, (_, i) => {
    const n = i + 1;
    const id = floor * 100 + n;
    const status: UnitStatus = SITE.sold.includes(id) ? "sold" : SITE.reserved.includes(id) ? "reserved" : SITE.pending.includes(id) ? "pending" : "available";
    // Floors 1–4 follow the same plan: unit n is model A..G (101 = 1A … 407 = 4G); the annex holds roofs 1–4.
    const model: ModelKey | null = floor <= 4 ? TYPE_ORDER[n - 1] : ROOF_ORDER[n - 1];
    return { id, floor, n, status, model };
  }),
);

export const TOTAL_UNITS = UNITS.length;
export const countBy = (s: UnitStatus) => UNITS.filter((u) => u.status === s).length;
export const availableOf = (k: ModelKey) => UNITS.filter((u) => u.model === k && u.status === "available").length;
export const unitsOf = (k: ModelKey) => UNITS.filter((u) => u.model === k).length;

export type LayoutStatus = UnitStatus;
/** A layout takes the "best" status among its units: available, then pending, then reserved, else sold. */
export function layoutStatus(k: ModelKey): LayoutStatus {
  const us = UNITS.filter((u) => u.model === k);
  return UNIT_STATUSES.find((s) => us.some((u) => u.status === s)) ?? "sold";
}
export const MIN_PRICE = Math.min(...MODELS.map((m) => m.price));

export const unitLabel = (id: number, lang: Lang) => (id >= 500 ? (lang === "ar" ? "روف " : "Roof ") + (id - 500) : String(id));

export const FLOOR_NAME: Record<number, L> = {
  1: { ar: "الدور الأول", en: "First floor" },
  2: { ar: "الدور الثاني", en: "Second floor" },
  3: { ar: "الدور الثالث", en: "Third floor" },
  4: { ar: "الدور الرابع", en: "Fourth floor" },
  5: { ar: "الملحق · الروفات", en: "Annex · Roofs" },
};
export const FLOOR_NOTE: Record<number, L> = {
  1: { ar: "7 شقق · نماذج A إلى G", en: "7 apartments · models A–G" },
  2: { ar: "7 شقق · نماذج A إلى G", en: "7 apartments · models A–G" },
  3: { ar: "7 شقق · نماذج A إلى G", en: "7 apartments · models A–G" },
  4: { ar: "7 شقق · نماذج A إلى G", en: "7 apartments · models A–G" },
  5: { ar: "4 روفات", en: "4 roof units" },
};

/* ---------- location ---------- */

/** Shatt site pin, from the client's Google Maps link (SITE.site.mapUrl): 21°46'41.7"N 39°04'10.3"E, Al-Yaqoot, North Obhur. */
export const PROJECT_COORDS: [number, number] = [21.778245, 39.06952];

export type PoiIcon = "wave" | "hospital" | "stadium" | "tower" | "plane";
/** Landmarks near Shatt: `url` is the client's Google Maps link, used by the map list, the marker popups and the project page. */
export const POI: { name: L; icon: PoiIcon; time: L; coords: [number, number]; url: string }[] = [
  { name: { ar: "كورنيش أبحر الشمالية", en: "North Obhur Corniche" }, icon: "wave", time: { ar: "5 دقائق", en: "5 min" }, coords: [21.770198, 39.055399], url: "https://www.google.com/maps?q=21.770198,39.055399" },
  { name: { ar: "مجمع الملك عبدالله الطبي", en: "King Abdullah Medical Complex" }, icon: "hospital", time: { ar: "7 دقائق", en: "7 min" }, coords: [21.7684946, 39.0968358], url: "https://maps.app.goo.gl/mZos3HYDxkwDqsxf7" },
  { name: { ar: "ملعب الجوهرة", en: "Al-Jawhara Stadium" }, icon: "stadium", time: { ar: "12 دقيقة", en: "12 min" }, coords: [21.7631, 39.1648], url: "https://maps.app.goo.gl/SaMGzFhERvck69sm9" },
  { name: { ar: "برج جدة", en: "Jeddah Tower" }, icon: "tower", time: { ar: "15 دقيقة", en: "15 min" }, coords: [21.7329902, 39.0796545], url: "https://maps.app.goo.gl/5TYSqAUbDso9tkCy8" },
  { name: { ar: "مطار الملك عبد العزيز الدولي", en: "King Abdulaziz International Airport" }, icon: "plane", time: { ar: "25 دقيقة", en: "25 min" }, coords: [21.6796, 39.1565], url: "https://maps.app.goo.gl/HDyCUwn7WdhArh3ZA" },
];

/**
 * Wasm projects: the projects page, its cards and the map all read this list.
 * Only real projects belong here; add an entry (status, address, coordinates, figures) when one launches.
 */
export type ProjectStatus = "available" | "development" | "sold";
export type Project = {
  slug: string;
  name: L;
  district: L;
  city: L;
  address: L;
  status: ProjectStatus;
  coords: [number, number];
  img: string;
  mapUrl: string;
  kinds: Kind[];
  units: number;
  available: number;
  layouts: number;
  areaMin: number;
  areaMax: number;
  priceFrom: number;
};
export const PROJECTS: Project[] = [
  {
    slug: "shatt",
    name: { ar: "مشروع شط", en: "Shatt" },
    district: { ar: "حي الياقوت، أبحر الشمالية", en: "Al-Yaqout, North Obhur" },
    city: { ar: "جدة", en: "Jeddah" },
    address: SITE.site.address,
    status: "development",
    coords: PROJECT_COORDS,
    img: IMG.front,
    mapUrl: SITE.site.mapUrl,
    kinds: ["studio", "2br", "3br", "roof"],
    units: TOTAL_UNITS,
    available: countBy("available"),
    layouts: MODELS.length,
    areaMin: MIN_AREA,
    areaMax: MAX_AREA,
    priceFrom: MIN_PRICE,
  },
];
export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);
/** The layouts and units in this file all belong to Shatt. */
export const SHATT = PROJECTS[0];
export const layoutHref = (m: Model) => `/projects/${SHATT.slug}/${modelSlug(m)}`;

/* ---------- features (from the original 25-feature list) ---------- */

export const FEATURE_GROUPS: { icon: string; title: L; items: L }[] = [
  {
    icon: "/images/icons/features/luxury-finishes.png",
    title: { ar: "التشطيبات والتصميم", en: "Finishes & design" },
    items: {
      ar: "تشطيبات فاخرة، أرضيات 60×120، دهانات جوتن أو الجزيرة، أسقف عالية فندقية، إنارة مانعة للتوهج، دش شاور مطري، كراسي معلّقة، بلكونات وشبابيك واسعة.",
      en: "Premium finishes, 60×120 floor tiles, Jotun or Al-Jazeera paints, high hotel-style ceilings, anti-glare lighting, rain showers, wall-hung toilets, wide balconies and windows.",
    },
  },
  {
    icon: "/images/icons/features/smart-home.png",
    title: { ar: "ذكي وآمن", en: "Smart & secure" },
    items: {
      ar: "سمارت هوم، دخول ذكي، كاميرات مراقبة للمواقف وكل الأدوار، حساسات حركة، سماعات محيطية بصالة العائلة.",
      en: "Smart home, smart entry, CCTV for parking and every floor, motion sensors, surround speakers in the family lounge.",
    },
  },
  {
    icon: "/images/icons/features/gym.png",
    title: { ar: "مرافق السكان", en: "Residents' amenities" },
    items: {
      ar: "نادي رياضي، لاونج للسكان، غرفة ألعاب أطفال، مصعدان فل أوتوماتيك، مدخل مكيّف، مواقف وخزانات مستقلة.",
      en: "Gym, residents' lounge, kids' playroom, two fully automatic elevators, air-conditioned lobby, private parking and water tanks.",
    },
  },
  {
    icon: "/images/icons/features/thermal-insulation.png",
    title: { ar: "تمديدات وعزل", en: "Services & insulation" },
    items: {
      ar: "تمديد 6 مل للغسيل والسخانات والفرن، كابلات إنترنت لكل الغرف، تمديد مكيفات سبليت، عزل حراري للواجهات، عزل مائي لدورات المياه والأسطح.",
      en: "6 mm wiring for laundry, heaters and oven, network cabling in every room, split-AC ducting, thermal façade insulation, waterproofing for bathrooms and roofs.",
    },
  },
];

/** The 25 project features from the original page, in its four groups, each with its original icon. */
type Feature = { icon: string; t: L; s?: L };
const f = (icon: string, ar: string, en: string, sAr?: string, sEn?: string): Feature => ({
  icon: `/images/icons/features/${icon}.png`,
  t: { ar, en },
  ...(sAr ? { s: { ar: sAr, en: sEn! } } : {}),
});
export const FEATURES: { title: L; items: Feature[] }[] = [
  {
    title: { ar: "التشطيبات والتصميم", en: "Finishes & design" },
    items: [
      f("luxury-finishes", "تشطيبات فاخرة", "Premium finishes"),
      f("floor-tiles", "أرضيات 60×120", "60×120 floor tiles"),
      f("paints", "دهانات جوتن أو الجزيرة", "Jotun or Al-Jazeera paints"),
      f("high-ceilings", "أسقف عالية", "High ceilings", "فندقية", "Hotel-style"),
      f("anti-glare-lighting", "إنارة مانعة للتوهج", "Anti-glare lighting"),
      f("rain-shower", "دش شاور مطري", "Rain showers"),
      f("hanging-chairs", "كراسي معلّقة", "Wall-hung toilets"),
      f("balconies", "بلكونات وشبابيك", "Balconies and windows", "واسعة", "Wide"),
    ],
  },
  {
    title: { ar: "ذكي وآمن", en: "Smart & secure" },
    items: [
      f("smart-home", "سمارت هوم", "Smart home"),
      f("smart-entry", "دخول ذكي", "Smart entry"),
      f("cctv", "كاميرات مراقبة", "CCTV cameras", "للمواقف وكل الأدوار", "Parking and every floor"),
      f("motion-sensors", "حساسات حركة", "Motion sensors"),
      f("surround-speakers", "سماعات محيطية", "Surround speakers", "بصالة العائلة", "In the family lounge"),
    ],
  },
  {
    title: { ar: "مرافق السكان", en: "Residents' amenities" },
    items: [
      f("gym", "نادي رياضي", "Gym"),
      f("residents-lounge", "لاونج للسكان", "Residents' lounge"),
      f("kids-playroom", "غرفة ألعاب أطفال", "Kids' playroom"),
      f("elevators", "2 مصاعد", "2 elevators", "فل أوتوماتيك", "Fully automatic"),
      f("ac-entrance", "مدخل مكيّف", "Air-conditioned entrance"),
      f("parking", "مواقف مستقلة", "Private parking"),
      f("water-tanks", "خزانات مستقلة", "Separate water tanks"),
    ],
  },
  {
    title: { ar: "تمديدات وعزل", en: "Wiring & insulation" },
    items: [
      f("power-6mm", "تمديد 6 مل", "6 mm power lines", "لغرف الغسيل والسخانات والفرن", "For laundry, heaters and oven"),
      f("network-cabling", "تمديد كابلات", "Network cabling", "إنترنت لكل الغرف", "Internet in every room"),
      f("split-ac", "تمديد مكيفات", "AC piping", "سبليت", "Split units"),
      f("thermal-insulation", "عزل حراري", "Thermal insulation", "للواجهات", "Facades"),
      f("waterproofing", "عزل مائي", "Waterproofing", "لدورات المياه والأسطح", "Bathrooms and roofs"),
    ],
  },
];

export const GUARANTEES: { years: string; item: L }[] = [
  { years: "25", item: { ar: "القواطع والأفياش", en: "breakers and sockets" } },
  { years: "10", item: { ar: "تأمين التعاونية", en: "Tawuniya insurance" } },
  { years: "3", item: { ar: "إضاءة وسباكة", en: "lighting and plumbing" } },
  { years: "3", item: { ar: "تمديد تكييف", en: "AC installation" } },
  { years: "1", item: { ar: "اتحاد ملاك", en: "owners' association" } },
];

/* ---------- testimonials — PLACEHOLDER: the original file has none ---------- */

export const TESTIMONIALS: { quote: L; name: L; role: L; placeholder: boolean }[] = [1, 2, 3, 4].map((i) => ({
  quote: {
    ar: "هنا يظهر رأي أحد عملاء شط بعد الحجز أو الاستلام. استبدل هذا النص بتجربة عميل حقيقية وموافَق على نشرها.",
    en: "A Shatt client's review appears here after booking or handover. Replace this text with a real, approved client testimonial.",
  },
  name: { ar: `اسم العميل ${i}`, en: `Client name ${i}` },
  role: { ar: "مالك وحدة في شط", en: "Shatt unit owner" },
  placeholder: true,
}));

/** Names that appear in the client's own copy (paints, insurer, licensing programme). Text wordmarks; swap for logo files if licensed. */
export const PARTNERS: L[] = [
  { ar: "جوتن", en: "Jotun" },
  { ar: "دهانات الجزيرة", en: "Al-Jazeera Paints" },
  { ar: "التعاونية", en: "Tawuniya" },
  { ar: "وافي", en: "Wafi" },
  { ar: "فال", en: "FAL" },
];

/* ---------- articles — written from the project facts; review before launch ---------- */

export type Article = { slug: string; img: string; tag: L; date: L; read: L; title: L; excerpt: L; body: { h?: L; p: L }[] };

export const ARTICLES: Article[] = [
  {
    slug: "north-obhur",
    img: IMG.angle,
    tag: { ar: "الموقع", en: "Location" },
    date: { ar: "14 ديسمبر 2026", en: "14 Dec 2026" },
    read: { ar: "4 دقائق قراءة", en: "4 min read" },
    title: { ar: "أبحر الشمالية.. لماذا هي وجهة السكن القادمة في جدة؟", en: "North Obhur: why it's Jeddah's next place to live" },
    excerpt: {
      ar: "تجمع المنطقة بين سحر الواجهة البحرية وحيوية مدينة تنمو وتتجدد، على بُعد دقائق من الكورنيش وملعب الجوهرة.",
      en: "The area pairs a sea-front setting with a growing, renewing city, minutes from the corniche and Al-Jawhara Stadium.",
    },
    body: [
      {
        p: {
          ar: "في الجزء الشمالي من جدة، تمتد أبحر الشمالية كواحدة من أكثر المناطق الساحلية تميّزًا في المدينة، حيث يرسم البحر ملامح المكان، وتمنح الطبيعة المشهد اتساعه وهدوءه.",
          en: "In the north of Jeddah, North Obhur stretches out as one of the city's most distinctive coastal districts, a place shaped by the sea, where nature gives the view its breadth and calm.",
        },
      },
      {
        h: { ar: "واجهة بحرية ومدينة تتجدد", en: "A waterfront and a city that keeps renewing" },
        p: {
          ar: "تجمع المنطقة بين سحر الواجهة البحرية وحيوية مدينة تنمو وتتجدد، لتشكّل وجهة تحمل طابعًا خاصًا، تتناغم فيها أصالة البحر مع ملامح الحياة العصرية، ويظل الأفق فيها جزءًا من هوية المكان.",
          en: "The district combines the charm of the waterfront with the energy of a growing city, a destination with its own character where the sea's heritage meets modern life and the horizon stays part of the place.",
        },
      },
      {
        h: { ar: "كل ما تحتاجه على بُعد دقائق", en: "Everything you need, minutes away" },
        p: {
          ar: "من مشروع شط في حي الياقوت: 5 دقائق إلى كورنيش أبحر الشمالية، و7 دقائق إلى مجمع الملك عبدالله الطبي، و12 دقيقة إلى ملعب الجوهرة، و15 دقيقة إلى برج جدة، و25 دقيقة إلى مطار الملك عبد العزيز الدولي.",
          en: "From Shatt in Al-Yaqout: 5 minutes to North Obhur Corniche, 7 to King Abdullah Medical Complex, 12 to Al-Jawhara Stadium, 15 to Jeddah Tower and 25 to King Abdulaziz International Airport.",
        },
      },
      {
        h: { ar: "لماذا شط؟", en: "Why Shatt?" },
        p: {
          ar: "استلهمنا شَط من البحر، من اتساعه وهدوئه، ومن قدرته على أن يمنح اللحظات العادية معنى استثنائيًا. فجاءت رؤيته لتجمع بين رقيّ السكن وجمال الموقع.",
          en: "Shatt draws on the sea: its breadth, its calm, and its way of giving ordinary moments extraordinary meaning. The vision brings together refined living and a beautiful location.",
        },
      },
    ],
  },
  {
    slug: "choose-your-layout",
    img: IMG.floor,
    tag: { ar: "دليل المشتري", en: "Buyer's guide" },
    date: { ar: "7 ديسمبر 2026", en: "7 Dec 2026" },
    read: { ar: "3 دقائق قراءة", en: "3 min read" },
    title: { ar: "كيف تختار نموذج شقتك في شط من A إلى G؟", en: "How to choose your Shatt apartment, from A to G" },
    excerpt: {
      ar: "من الاستوديو بمساحة 58 م² إلى الشقة ذات الغرف الثلاث بمساحة 131 م²، قارن المساحات والواجهات والأسعار.",
      en: "From 58 m² studios to 131 m² three-bedroom homes: compare sizes, façades and prices side by side.",
    },
    body: [
      {
        p: {
          ar: "تتكرر النماذج السبعة من A إلى G في الأدوار من الأول إلى الرابع، ويضم الملحق أربعة روفات بأسطحها الخاصة. إليك طريقة سريعة للمقارنة.",
          en: "The seven models, A to G, repeat on the first to fourth floors, and the annex holds four roof homes with private terraces. Here's a quick way to compare them.",
        },
      },
      {
        h: { ar: "الاستوديوهات: B وC وF", en: "Studios: B, C and F" },
        p: {
          ar: "نموذجا B وC بمساحة 58 م² وواجهة غربية على شارع بسعر 225,000 ر.س، ونموذج F بمساحة 70 م² وواجهة داخلية بسعر 210,000 ر.س.",
          en: "Models B and C are 58 m² with a west, street-facing façade at SAR 225,000; model F is 70 m² with an internal façade at SAR 210,000.",
        },
      },
      {
        h: { ar: "غرفتان: D وG", en: "Two bedrooms: D and G" },
        p: {
          ar: "كلاهما بمساحة 89 م²؛ نموذج D بواجهة غربية على شارع بسعر 319,000 ر.س، ونموذج G بواجهة داخلية بسعر 299,000 ر.س.",
          en: "Both are 89 m². Model D faces west onto the street at SAR 319,000; model G has an internal façade at SAR 299,000.",
        },
      },
      {
        h: { ar: "ثلاث غرف: A وE", en: "Three bedrooms: A and E" },
        p: {
          ar: "نموذج A بمساحة 131 م² على شارعين بسعر 460,000 ر.س، ونموذج E بمساحة 130 م² بواجهة شمالية بسعر 435,000 ر.س. يضم كل منهما صالة ومطبخًا ومجلس رجال وغرفة ماستر وغرفة نوم وبلكونًا و3 دورات مياه.",
          en: "Model A is 131 m² on a corner with two streets at SAR 460,000; model E is 130 m² facing north at SAR 435,000. Each has a living room, kitchen, majlis, master bedroom, bedroom, balcony and 3 bathrooms.",
        },
      },
      {
        h: { ar: "الروفات", en: "Roof homes" },
        p: {
          ar: "من 139 إلى 180 م² بأسطح خاصة من 34 إلى 80 م²، وأسعار من 480,000 إلى 640,000 ر.س.",
          en: "From 139 to 180 m² with private terraces of 34 to 80 m², priced from SAR 480,000 to 640,000.",
        },
      },
    ],
  },
  {
    slug: "guarantees",
    img: IMG.kitchen,
    tag: { ar: "الجودة", en: "Quality" },
    date: { ar: "30 نوفمبر 2026", en: "30 Nov 2026" },
    read: { ar: "دقيقتان قراءة", en: "2 min read" },
    title: { ar: "ضمانات تصل إلى 25 سنة: ماذا تعني لك؟", en: "Guarantees of up to 25 years: what they mean for you" },
    excerpt: {
      ar: "ضمان 25 سنة على القواطع والأفياش، و10 سنوات تأمين التعاونية، و3 سنوات على الإضاءة والسباكة والتكييف.",
      en: "25 years on breakers and sockets, 10 years of Tawuniya insurance, and 3 years on lighting, plumbing and AC.",
    },
    body: [
      {
        p: {
          ar: "تأتي كل وحدة في شط بحزمة ضمانات واضحة المدة لكل بند، لتطمئن على بيتك بعد الاستلام.",
          en: "Every Shatt home comes with a clear warranty period for each item, so you can be confident in your home after handover.",
        },
      },
      {
        h: { ar: "مدة الضمان لكل بند", en: "Warranty period per item" },
        p: {
          ar: "25 سنة على القواطع والأفياش، و10 سنوات تأمين التعاونية، و3 سنوات على الإضاءة والسباكة، و3 سنوات على تمديد التكييف، وسنة لاتحاد الملاك.",
          en: "25 years on breakers and sockets, 10 years of Tawuniya insurance, 3 years on lighting and plumbing, 3 years on AC installation, and 1 year of owners' association.",
        },
      },
      {
        h: { ar: "جودة من الأساس", en: "Quality from the ground up" },
        p: {
          ar: "عزل حراري للواجهات، وعزل مائي لدورات المياه والأسطح، وتمديد 6 مل للغسيل والسخانات والفرن، وتمديد مكيفات سبليت وكابلات إنترنت لكل الغرف.",
          en: "Thermal façade insulation, waterproofing for bathrooms and roofs, 6 mm wiring for laundry, heaters and oven, split-AC ducting and network cabling in every room.",
        },
      },
    ],
  },
];

export const articleBySlug = (slug: string) => ARTICLES.find((a) => a.slug === slug);
