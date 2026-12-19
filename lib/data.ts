/*
 * بيانات المشروع: عدّل هذه القيم فقط، وباقي الصفحة يتحدّث تلقائياً
 * Project data — edit the values here; every section of the page reads from this file.
 */

export const SITE = {
  name: "شط",
  /** رقم واتساب فريق المبيعات بالصيغة الدولية بدون + */
  whatsapp: "966500000000",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=%D8%AD%D9%8A+%D8%A7%D9%84%D9%84%D8%A4%D9%84%D8%A4+%D8%A3%D8%A8%D8%AD%D8%B1+%D8%A7%D9%84%D8%B4%D9%85%D8%A7%D9%84%D9%8A%D8%A9+%D8%AC%D8%AF%D8%A9",
  /** رخصة الإعلان العقاري (فال) */
  fal: "————",
  /** ترخيص البيع على الخارطة (وافي) */
  wafi: "————",
  /** أضف روابط الحسابات هنا */
  social: { snapchat: "", instagram: "", tiktok: "", x: "" } as Record<SocialKey, string>,
  /** اجعلها false عند إدخال الحالة الفعلية للوحدات */
  sampleStatus: true,
  /** رابط الجولة الافتراضية 360°: ضع الرابط بين علامتي الاقتباس، أو اتركه فارغاً */
  tourUrl:
    "https://krpano.com/releases/1.24/viewer/krpano.html?xml=examples/depthmap/gravina-apartment-tour/main.xml",
  /** حالة الوحدات التجريبية. القيمة الافتراضية متاحة */
  sold: [101, 102, 105, 203, 306],
  reserved: [104, 201, 307, 402],
};

export type SocialKey = "snapchat" | "instagram" | "tiktok" | "x";

export const NAV_LINKS: [href: string, label: string][] = [
  ["#shatt", "عن شط"],
  ["#features", "المميزات"],
  ["#guarantees", "الضمانات"],
  ["#plans", "النماذج والروفات"],
  ["#units", "الوحدات"],
  ["#location", "الموقع"],
  ["#gallery", "المعرض"],
  ["#about", "عن وسم"],
];

/* ---------- features ---------- */

export type FeatureItem = { icon: string; title: string; sub?: string };
export type FeatureGroup = { title: string; items: FeatureItem[] };

const fi = (name: string) => `/images/icons/features/${name}.png`;

export const FEATURE_GROUPS: FeatureGroup[] = [
  {
    title: "التشطيبات والتصميم",
    items: [
      { icon: fi("luxury-finishes"), title: "تشطيبات فاخرة" },
      { icon: fi("floor-tiles"), title: "أرضيات 60×120" },
      { icon: fi("paints"), title: "دهانات جوتن أو الجزيرة" },
      { icon: fi("high-ceilings"), title: "أسقف عالية", sub: "فندقية" },
      { icon: fi("anti-glare-lighting"), title: "إنارة مانعة للتوهج" },
      { icon: fi("rain-shower"), title: "دش شاور مطري" },
      { icon: fi("hanging-chairs"), title: "كراسي معلّقة" },
      { icon: fi("balconies"), title: "بلكونات وشبابيك", sub: "واسعة" },
    ],
  },
  {
    title: "ذكي وآمن",
    items: [
      { icon: fi("smart-home"), title: "سمارت هوم" },
      { icon: fi("smart-entry"), title: "دخول ذكي" },
      { icon: fi("cctv"), title: "كاميرات مراقبة", sub: "للمواقف وكل الأدوار" },
      { icon: fi("motion-sensors"), title: "حساسات حركة" },
      { icon: fi("surround-speakers"), title: "سماعات محيطية", sub: "بصالة العائلة" },
    ],
  },
  {
    title: "مرافق السكان",
    items: [
      { icon: fi("gym"), title: "نادي رياضي" },
      { icon: fi("residents-lounge"), title: "لاونج للسكان" },
      { icon: fi("kids-playroom"), title: "غرفة ألعاب أطفال" },
      { icon: fi("elevators"), title: "2 مصاعد", sub: "فل أوتوماتيك" },
      { icon: fi("ac-entrance"), title: "مدخل مكيّف" },
      { icon: fi("parking"), title: "مواقف مستقلة" },
      { icon: fi("water-tanks"), title: "خزانات مستقلة" },
    ],
  },
  {
    title: "تمديدات وعزل",
    items: [
      { icon: fi("power-6mm"), title: "تمديد 6 مل", sub: "لغرف الغسيل والسخانات والفرن" },
      { icon: fi("network-cabling"), title: "تمديد كابلات", sub: "إنترنت لكل الغرف" },
      { icon: fi("split-ac"), title: "تمديد مكيفات", sub: "سبليت" },
      { icon: fi("thermal-insulation"), title: "عزل حراري", sub: "للواجهات" },
      { icon: fi("waterproofing"), title: "عزل مائي", sub: "لدورات المياه والأسطح" },
    ],
  },
];

export const GUARANTEES: [num: string, unit: string, text: string][] = [
  ["25", "سنة", "القواطع والأفياش"],
  ["10", "سنوات", "تأمين التعاونية"],
  ["03", "سنوات", "إضاءة وسباكة"],
  ["03", "سنوات", "تمديد تكييف"],
  ["02", "سنتين", "اتحاد ملاك"],
];

/* ---------- apartment models ---------- */

export type TypeKey = "A" | "B" | "C" | "D" | "E" | "F" | "G";
export type RoofKey = "R1" | "R2" | "R3" | "R4";
export type ChoiceKey = TypeKey | RoofKey;

export type ApartmentType = {
  name: string;
  kind: string;
  area: number;
  price: number;
  facade: string;
  feats: string[];
  plan: string;
  planW: number;
  planH: number;
};

export const TYPES: Record<TypeKey, ApartmentType> = {
  A: { name: "نموذج A", kind: "3 غرف", area: 131, price: 460000, facade: "على شارعين", feats: ["صالة", "مطبخ", "مجلس رجال", "غرفة ماستر", "غرفة نوم", "بلكون", "3 دورات مياه"], plan: "/images/plans/model-a.jpg", planW: 820, planH: 508 },
  B: { name: "نموذج B", kind: "ستوديو", area: 58, price: 225000, facade: "غربية على شارع", feats: ["صالة", "دورة مياه", "بلكون", "بوفيه", "غرفة نوم"], plan: "/images/plans/model-b.jpg", planW: 820, planH: 588 },
  C: { name: "نموذج C", kind: "ستوديو", area: 58, price: 225000, facade: "غربية على شارع", feats: ["صالة", "دورة مياه", "بلكون", "بوفيه", "غرفة نوم"], plan: "/images/plans/model-c.jpg", planW: 820, planH: 592 },
  D: { name: "نموذج D", kind: "غرفتان", area: 89, price: 319000, facade: "غربية على شارع", feats: ["صالة", "دورة مياه", "بوفيه", "2 غرفة نوم"], plan: "/images/plans/model-d.jpg", planW: 820, planH: 450 },
  E: { name: "نموذج E", kind: "3 غرف", area: 130, price: 435000, facade: "شمالية على شارع", feats: ["صالة", "مطبخ", "مجلس رجال", "غرفة ماستر", "غرفة نوم", "بلكون", "3 دورات مياه"], plan: "/images/plans/model-e.jpg", planW: 820, planH: 885 },
  F: { name: "نموذج F", kind: "ستوديو", area: 70, price: 210000, facade: "داخلية", feats: ["صالة", "دورة مياه", "2 غرفة نوم", "بوفيه"], plan: "/images/plans/model-f.jpg", planW: 820, planH: 541 },
  G: { name: "نموذج G", kind: "غرفتان", area: 89, price: 299000, facade: "داخلية", feats: ["صالة", "دورة مياه", "2 غرفة نوم", "بوفيه"], plan: "/images/plans/model-g.jpg", planW: 820, planH: 547 },
};

export type Roof = {
  name: string;
  area: number;
  built: number;
  terrace: number;
  price: number;
  facade: string;
  plan: string;
  planW: number;
  planH: number;
};

export const ROOF_FEATS = ["صالة", "مطبخ", "مجلس رجال", "غرفة ماستر", "غرفة نوم", "سطح", "3 دورات مياه"];

export const ROOFS: Record<RoofKey, Roof> = {
  R1: { name: "روف 1", area: 139, built: 105, terrace: 34, price: 480000, facade: "داخلية", plan: "/images/plans/roof-1.jpg", planW: 800, planH: 950 },
  R2: { name: "روف 2", area: 159, built: 110, terrace: 49, price: 540000, facade: "شمالية على شارع", plan: "/images/plans/roof-2.jpg", planW: 1000, planH: 871 },
  R3: { name: "روف 3", area: 180, built: 100, terrace: 80, price: 640000, facade: "شمالية غربية على شارع", plan: "/images/plans/roof-3.jpg", planW: 790, planH: 1000 },
  R4: { name: "روف 4", area: 159, built: 110, terrace: 49, price: 540000, facade: "شمالية على شارع", plan: "/images/plans/roof-4.jpg", planW: 1000, planH: 661 },
};

export const TYPE_KEYS = Object.keys(TYPES) as TypeKey[];
export const ROOF_KEYS = Object.keys(ROOFS) as RoofKey[];

export function choiceName(k: ChoiceKey): string {
  return k in TYPES ? TYPES[k as TypeKey].name : ROOFS[k as RoofKey].name;
}

const ROOM_ICONS = {
  sofa: "/images/icons/rooms/sofa.png",
  kitchen: "/images/icons/rooms/kitchen.png",
  bed: "/images/icons/rooms/bed.png",
  balcony: "/images/icons/rooms/balcony.png",
  bath: "/images/icons/rooms/bath.png",
  buffet: "/images/icons/rooms/buffet.png",
};

export function roomIcon(t: string): string {
  if (t.includes("سطح")) return ROOM_ICONS.balcony;
  if (t.includes("مياه")) return ROOM_ICONS.bath;
  if (t.includes("غرفة")) return ROOM_ICONS.bed;
  if (t.includes("بلكون")) return ROOM_ICONS.balcony;
  if (t.includes("مطبخ")) return ROOM_ICONS.kitchen;
  if (t.includes("بوفيه")) return ROOM_ICONS.buffet;
  return ROOM_ICONS.sofa;
}

export function money(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + " ر.س";
}

/* ---------- units / availability ---------- */

export type UnitStatus = "available" | "reserved" | "sold";
export type Unit = { id: number; floor: number; n: number; status: UnitStatus; type: TypeKey | null };

export const STATUS_LABEL: Record<UnitStatus, string> = { available: "متاحة", reserved: "محجوزة", sold: "مباعة" };
export const STATUS_COLOR: Record<UnitStatus, string> = { available: "var(--ok)", reserved: "var(--warn)", sold: "var(--sold)" };

export const FLOOR_ORDER = [1, 2, 3, 4, 5];
export const FLOOR_NAME: Record<number, string> = { 1: "الدور الأول", 2: "الدور الثاني", 3: "الدور الثالث", 4: "الدور الرابع", 5: "الملحق · الروفات" };
export const FLOOR_NOTE: Record<number, string> = { 1: "5 شقق وخدمات عامة", 2: "7 شقق · نماذج A إلى G", 3: "7 شقق · نماذج A إلى G", 4: "7 شقق · نماذج A إلى G", 5: "4 روفات" };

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
    const type = floor >= 2 && floor <= 4 ? (TYPE_KEYS[n - 1] ?? null) : null;
    return { id, floor, n, status, type };
  }),
);

export const TOTAL_UNITS = UNITS.length;

export const STATUS_COUNTS: Record<UnitStatus, number> = UNITS.reduce(
  (c, u) => ({ ...c, [u.status]: c[u.status] + 1 }),
  { available: 0, reserved: 0, sold: 0 } as Record<UnitStatus, number>,
);

export function unitLabel(id: number): string {
  return id >= 500 ? "روف " + (id - 500) : String(id);
}

/* ---------- location & gallery ---------- */

export type PoiIcon = "wave" | "hospital" | "stadium" | "tower" | "plane";

export const POI: [name: string, icon: PoiIcon, time: string][] = [
  ["كورنيش أبحر الشمالية", "wave", "5 دقائق"],
  ["مجمع الملك عبدالله الطبي", "hospital", "7 دقائق"],
  ["ملعب الجوهرة", "stadium", "12 دقيقة"],
  ["برج جدة", "tower", "15 دقيقة"],
  ["مطار الملك عبد العزيز الدولي", "plane", "25 دقيقة"],
];

export const GALLERY: [title: string, sub: string][] = [
  ["واجهة المبنى", "رندر خارجي"],
  ["الواجهة من الزاوية", "رندر خارجي"],
  ["غرفة النوم الرئيسية", "رندر داخلي"],
  ["المدخل", "رندر خارجي"],
  ["المطبخ", "رندر داخلي"],
  ["السطح", "رندر خارجي"],
];

export function waUrl(text: string): string {
  return "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(text);
}

export const WA_GENERAL = waUrl("السلام عليكم، أرغب بالاستفسار عن شقق " + SITE.name);
