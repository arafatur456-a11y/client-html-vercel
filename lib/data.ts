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
  watermark: "WASM",
  about: {
    ar: "من قلب جدة تنطلق وَسم بعقلية تنظر إلى التطوير العقاري باعتباره فرصة لإعادة تخيّل ما يمكن أن تكون عليه الأماكن.",
    en: "Born in the heart of Jeddah, Wasm sees real estate development as a chance to reimagine what places can be.",
  },
};

export const SITE = {
  /** رقم واتساب فريق المبيعات بالصيغة الدولية بدون + — PLACEHOLDER (from the original file) */
  whatsapp: "966500000000",
  /** رقم الاتصال — PLACEHOLDER: the original file only had the WhatsApp number */
  phone: "966500000000",
  /** PLACEHOLDER: not in the original file. Leave empty to hide the email row. */
  email: "",
  address: { ar: "حي اللؤلؤ، أبحر الشمالية، جدة", en: "Al Lulu District, North Obhur, Jeddah" },
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=%D8%AD%D9%8A+%D8%A7%D9%84%D9%84%D8%A4%D9%84%D8%A4+%D8%A3%D8%A8%D8%AD%D8%B1+%D8%A7%D9%84%D8%B4%D9%85%D8%A7%D9%84%D9%8A%D8%A9+%D8%AC%D8%AF%D8%A9",
  /** رخصة الإعلان العقاري (فال) — PLACEHOLDER */
  fal: "————",
  /** ترخيص البيع على الخارطة (وافي) — PLACEHOLDER */
  wafi: "————",
  /** أضف روابط الحسابات هنا — empty links render as disabled icons */
  social: { x: "", instagram: "", snapchat: "", tiktok: "" } as Record<SocialKey, string>,
  /** روابط تطبيق الملاك — empty = "coming soon" */
  appStore: "",
  googlePlay: "",
  /** رابط الجولة الافتراضية 360° */
  tourUrl:
    "https://krpano.com/releases/1.24/viewer/krpano.html?xml=examples/depthmap/gravina-apartment-tour/main.xml",
  /** اجعلها false عند إدخال الحالة الفعلية للوحدات */
  sampleStatus: true,
  /** حالة الوحدات التجريبية. القيمة الافتراضية متاحة */
  sold: [101, 102, 105, 203, 306],
  reserved: [104, 201, 307, 402],
};

export type SocialKey = "x" | "instagram" | "snapchat" | "tiktok";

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
  studio: { ar: "ستوديو", en: "Studio" },
  "2br": { ar: "غرفتان", en: "2 bedrooms" },
  "3br": { ar: "3 غرف", en: "3 bedrooms" },
  roof: { ar: "روف", en: "Roof" },
};

const F = {
  corner: { ar: "على شارعين", en: "Corner, two streets" },
  west: { ar: "غربية على شارع", en: "West, street-facing" },
  north: { ar: "شمالية على شارع", en: "North, street-facing" },
  inner: { ar: "داخلية", en: "Internal" },
  nw: { ar: "شمالية غربية على شارع", en: "North-west, street-facing" },
};

const R = {
  living: { ar: "صالة", en: "Living room" },
  kitchen: { ar: "مطبخ", en: "Kitchen" },
  majlis: { ar: "مجلس رجال", en: "Majlis" },
  master: { ar: "غرفة ماستر", en: "Master bedroom" },
  bed: { ar: "غرفة نوم", en: "Bedroom" },
  beds2: { ar: "2 غرفة نوم", en: "2 bedrooms" },
  balcony: { ar: "بلكون", en: "Balcony" },
  bath: { ar: "دورة مياه", en: "Bathroom" },
  baths3: { ar: "3 دورات مياه", en: "3 bathrooms" },
  pantry: { ar: "بوفيه", en: "Pantry" },
  terrace: { ar: "سطح", en: "Private terrace" },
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
  rooms: L[];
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
  { key: "F", name: { ar: "نموذج F", en: "Model F" }, kind: "studio", area: 70, price: 210000, facade: F.inner, rooms: [R.living, R.bath, R.beds2, R.pantry], plan: "/images/plans/model-f.jpg", planW: 820, planH: 541 },
  { key: "G", name: { ar: "نموذج G", en: "Model G" }, kind: "2br", area: 89, price: 299000, facade: F.inner, rooms: [R.living, R.bath, R.beds2, R.pantry], plan: "/images/plans/model-g.jpg", planW: 820, planH: 547 },
  { key: "R1", name: { ar: "روف 1", en: "Roof 1" }, kind: "roof", area: 139, built: 105, terrace: 34, price: 480000, facade: F.inner, rooms: roofRooms, plan: "/images/plans/roof-1.jpg", planW: 800, planH: 950 },
  { key: "R2", name: { ar: "روف 2", en: "Roof 2" }, kind: "roof", area: 159, built: 110, terrace: 49, price: 540000, facade: F.north, rooms: roofRooms, plan: "/images/plans/roof-2.jpg", planW: 1000, planH: 871 },
  { key: "R3", name: { ar: "روف 3", en: "Roof 3" }, kind: "roof", area: 180, built: 100, terrace: 80, price: 640000, facade: F.nw, rooms: roofRooms, plan: "/images/plans/roof-3.jpg", planW: 790, planH: 1000 },
  { key: "R4", name: { ar: "روف 4", en: "Roof 4" }, kind: "roof", area: 159, built: 110, terrace: 49, price: 540000, facade: F.north, rooms: roofRooms, plan: "/images/plans/roof-4.jpg", planW: 1000, planH: 661 },
];

export const modelByKey = (k: ModelKey) => MODELS.find((m) => m.key === k)!;

export function money(n: number, lang: Lang): string {
  const s = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return lang === "ar" ? s + " ر.س" : "SAR " + s;
}

/* ---------- units ---------- */

export type UnitStatus = "available" | "reserved" | "sold";
export type Unit = { id: number; floor: number; n: number; status: UnitStatus; model: ModelKey | null };

const TYPE_ORDER: TypeKey[] = ["A", "B", "C", "D", "E", "F", "G"];
const ROOF_ORDER: RoofKey[] = ["R1", "R2", "R3", "R4"];

export const UNITS: Unit[] = (
  [
    [1, 5],
    [2, 7],
    [3, 7],
    [4, 7],
    [5, 4],
  ] as const
).flatMap(([floor, count]) =>
  Array.from({ length: count }, (_, i) => {
    const n = i + 1;
    const id = floor * 100 + n;
    const status: UnitStatus = SITE.sold.includes(id) ? "sold" : SITE.reserved.includes(id) ? "reserved" : "available";
    const model: ModelKey | null = floor >= 2 && floor <= 4 ? TYPE_ORDER[n - 1] : floor === 5 ? ROOF_ORDER[n - 1] : null;
    return { id, floor, n, status, model };
  }),
);

export const TOTAL_UNITS = UNITS.length;
export const countBy = (s: UnitStatus) => UNITS.filter((u) => u.status === s).length;
export const availableOf = (k: ModelKey) => UNITS.filter((u) => u.model === k && u.status === "available").length;
export const unitsOf = (k: ModelKey) => UNITS.filter((u) => u.model === k).length;

export const unitLabel = (id: number, lang: Lang) => (id >= 500 ? (lang === "ar" ? "روف " : "Roof ") + (id - 500) : String(id));

export const FLOOR_NAME: Record<number, L> = {
  1: { ar: "الدور الأول", en: "First floor" },
  2: { ar: "الدور الثاني", en: "Second floor" },
  3: { ar: "الدور الثالث", en: "Third floor" },
  4: { ar: "الدور الرابع", en: "Fourth floor" },
  5: { ar: "الملحق · الروفات", en: "Annex · Roofs" },
};
export const FLOOR_NOTE: Record<number, L> = {
  1: { ar: "5 شقق وخدمات عامة", en: "5 apartments & shared services" },
  2: { ar: "7 شقق · نماذج A إلى G", en: "7 apartments · models A–G" },
  3: { ar: "7 شقق · نماذج A إلى G", en: "7 apartments · models A–G" },
  4: { ar: "7 شقق · نماذج A إلى G", en: "7 apartments · models A–G" },
  5: { ar: "4 روفات", en: "4 roof units" },
};

/* ---------- location ---------- */

/** Approximate coordinates — replace PROJECT_COORDS with the exact site pin. */
export const PROJECT_COORDS: [number, number] = [21.7725, 39.1105];

export type PoiIcon = "wave" | "hospital" | "stadium" | "tower" | "plane";
export const POI: { name: L; icon: PoiIcon; time: L; coords: [number, number] }[] = [
  { name: { ar: "كورنيش أبحر الشمالية", en: "North Obhur Corniche" }, icon: "wave", time: { ar: "5 دقائق", en: "5 min" }, coords: [21.7655, 39.0985] },
  { name: { ar: "مجمع الملك عبدالله الطبي", en: "King Abdullah Medical Complex" }, icon: "hospital", time: { ar: "7 دقائق", en: "7 min" }, coords: [21.7375, 39.1585] },
  { name: { ar: "ملعب الجوهرة", en: "Al-Jawhara Stadium" }, icon: "stadium", time: { ar: "12 دقيقة", en: "12 min" }, coords: [21.7631, 39.1648] },
  { name: { ar: "برج جدة", en: "Jeddah Tower" }, icon: "tower", time: { ar: "15 دقيقة", en: "15 min" }, coords: [21.7339, 39.0989] },
  { name: { ar: "مطار الملك عبد العزيز الدولي", en: "King Abdulaziz International Airport" }, icon: "plane", time: { ar: "25 دقيقة", en: "25 min" }, coords: [21.6796, 39.1565] },
];

/* ---------- features (from the original 25-feature list) ---------- */

export const FEATURE_GROUPS: { icon: string; title: L; items: L }[] = [
  {
    icon: "/images/icons/features/luxury-finishes.png",
    title: { ar: "التشطيبات والتصميم", en: "Finishes & design" },
    items: {
      ar: "تشطيبات فاخرة، أرضيات 60×120، دهانات جوتن أو الجزيرة، أسقف عالية فندقية، إنارة مانعة للتوهج، دش شاور مطري، كراسي معلّقة، بلكونات وشبابيك واسعة.",
      en: "Premium finishes, 60×120 floor tiles, Jotun or Al-Jazeera paints, high hotel-style ceilings, anti-glare lighting, rain showers, hanging chairs, wide balconies and windows.",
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

export const GUARANTEES: { years: string; item: L }[] = [
  { years: "25", item: { ar: "القواطع والأفياش", en: "breakers and sockets" } },
  { years: "10", item: { ar: "تأمين التعاونية", en: "Tawuniya insurance" } },
  { years: "3", item: { ar: "إضاءة وسباكة", en: "lighting and plumbing" } },
  { years: "3", item: { ar: "تمديد تكييف", en: "AC installation" } },
  { years: "2", item: { ar: "اتحاد ملاك", en: "owners' association" } },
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

export const ARTICLES: { img: string; tag: L; date: L; read: L; title: L; excerpt: L; href: string }[] = [
  {
    img: IMG.angle,
    tag: { ar: "الموقع", en: "Location" },
    date: { ar: "14 ديسمبر 2026", en: "14 Dec 2026" },
    read: { ar: "4 دقائق قراءة", en: "4 min read" },
    title: { ar: "أبحر الشمالية.. لماذا هي وجهة السكن القادمة في جدة؟", en: "North Obhur: why it's Jeddah's next place to live" },
    excerpt: {
      ar: "تجمع المنطقة بين سحر الواجهة البحرية وحيوية مدينة تنمو وتتجدد، على بُعد دقائق من الكورنيش وملعب الجوهرة.",
      en: "The area pairs a sea-front setting with a growing, renewing city, minutes from the corniche and Al-Jawhara Stadium.",
    },
    href: "#map",
  },
  {
    img: IMG.floor,
    tag: { ar: "دليل المشتري", en: "Buyer's guide" },
    date: { ar: "7 ديسمبر 2026", en: "7 Dec 2026" },
    read: { ar: "3 دقائق قراءة", en: "3 min read" },
    title: { ar: "كيف تختار نموذج شقتك في شط من A إلى G؟", en: "How to choose your Shatt apartment, from A to G" },
    excerpt: {
      ar: "من الاستوديو بمساحة 58 م² إلى الشقة ذات الغرف الثلاث بمساحة 131 م²، قارن المساحات والواجهات والأسعار.",
      en: "From 58 m² studios to 131 m² three-bedroom homes: compare sizes, façades and prices side by side.",
    },
    href: "#projects",
  },
  {
    img: IMG.kitchen,
    tag: { ar: "الجودة", en: "Quality" },
    date: { ar: "30 نوفمبر 2026", en: "30 Nov 2026" },
    read: { ar: "دقيقتان قراءة", en: "2 min read" },
    title: { ar: "ضمانات تصل إلى 25 سنة: ماذا تعني لك؟", en: "Guarantees of up to 25 years: what they mean for you" },
    excerpt: {
      ar: "ضمان 25 سنة على القواطع والأفياش، و10 سنوات تأمين التعاونية، و3 سنوات على الإضاءة والسباكة والتكييف.",
      en: "25 years on breakers and sockets, 10 years of Tawuniya insurance, and 3 years on lighting, plumbing and AC.",
    },
    href: "#faq",
  },
];
