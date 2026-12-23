export type CategoryId = "all" | "fish" | "tanks" | "plants" | "gear";

export interface CategoryInfo {
  id: CategoryId;
  label: string;
  labelEn: string;
  shortDesc: string;
}

export interface CatalogItem {
  id: string;
  category: Exclude<CategoryId, "all">;
  nameAr: string;
  nameEn: string;
  priceSar: number;
  priceNote?: string;
  badge?: string;
  available: boolean;
  image: string;
  shortDesc: string;
  fullDesc: string;
  specs: { label: string; value: string }[];
}

export const categories: CategoryInfo[] = [
  {
    id: "all",
    label: "جميع الأصناف",
    labelEn: "ALL COLLECTIONS",
    shortDesc: "استعرض كامل تشكيلة ريفر فيش",
  },
  {
    id: "tanks",
    label: "أحواض بيولوجية مخصصة",
    labelEn: "BIO AQUASCAPES",
    shortDesc: "تصميم وتنفيذ أحواض ريملس مزروعة للمنازل والمجالس والمكاتب",
  },
  {
    id: "plants",
    label: "نباتات حية وديكور طبيعي",
    labelEn: "PLANTS & HARDSCAPE",
    shortDesc: "نباتات مائية حية، أخشاب طبيعية، وصخور دراجون ستون",
  },
  {
    id: "fish",
    label: "أسماك نهرية متوافقة",
    labelEn: "FRESHWATER RIVER FISH",
    shortDesc: "ديسكس، أنجل فيش، أروانا، وأسماك أسراب منتقاة للأحواض المزروعة",
  },
  {
    id: "gear",
    label: "فلترة بيولوجية وإضاءة WRGB",
    labelEn: "BIO FILTRATION & LIGHTING",
    shortDesc: "فلاتر صامتة، تربة نشطة، وإضاءة لنمو النباتات الحية",
  },
];

/**
 * قائمة الأصناف المعروضة في الموقع.
 * يمكنك تعديل الأسعار أو استبدال مسارات الصور داخل مجلد public/images/ بسهولة.
 */
export const catalogItems: CatalogItem[] = [
  // 1) أسماك زينة مياه عذبة
  {
    id: "royal-discus",
    category: "fish",
    nameAr: "ديسكس ملكي فيروزي وذهبي",
    nameEn: "Royal Turquoise Discus",
    priceSar: 280,
    badge: "الأكثر طلباً",
    available: true,
    image: "/images/fish-discus.jpg",
    shortDesc: "ملك أحواض المياه العذبة بألوان فيروزية وذهبية متدرجة وحركة هادئة.",
    fullDesc:
      "سمكة ديسكس منتقاة بحجم متناسق وألوان زاهية عالية التباين، متأقلمة على المياه المعالجة وجاهزة للأحواض النباتية الهادئة. يتم فحص كل سمكة صحياً قبل التسليم.",
    specs: [
      { label: "الحجم التقريبي", value: "9 – 11 سم" },
      { label: "حرارة الماء", value: "28 – 30° م" },
      { label: "مستوى العناية", value: "متوسط" },
      { label: "حجم الحوض الموصى به", value: "150 لتر فأكثر" },
    ],
  },
  {
    id: "golden-arowana",
    category: "fish",
    nameAr: "أروانا ذهبي فاخر",
    nameEn: "Golden Crossback Arowana",
    priceSar: 1450,
    badge: "إصدار نادر",
    available: true,
    image: "/images/fish-arowana.jpg",
    shortDesc: "حضور مهيب بقشور ذهبية لامعة تلفت الأنظار في الأحواض الكبيرة.",
    fullDesc:
      "أروانا ذهبي منتقى بعناية بلمعان معدني واضح وزعانف متكاملة وسباحة انسيابية، مناسب لأحواض العرض الرئيسية والمجالس الفاخرة.",
    specs: [
      { label: "الحجم التقريبي", value: "18 – 22 سم" },
      { label: "حرارة الماء", value: "26 – 29° م" },
      { label: "مستوى العناية", value: "متقدم" },
      { label: "حجم الحوض الموصى به", value: "400 لتر فأكثر" },
    ],
  },
  {
    id: "gold-halfmoon-betta",
    category: "fish",
    nameAr: "بيتا هافمون ذهبي ملكي",
    nameEn: "Metallic Gold Halfmoon Betta",
    priceSar: 95,
    badge: "مثالي للمكاتب",
    available: true,
    image: "/images/fish-betta.jpg",
    shortDesc: "زعانف متدفقة كالحرير بلون ذهبي معدني، مناسب للأحواض المكتبية الأنيقة.",
    fullDesc:
      "سمكة بيتا هافمون بنقاء لوني عالٍ وزعانف واسعة ومتناسقة. خيار مثالي للأحواض المدمجة ذات الإضاءة الهادئة وسهلة العناية اليومية.",
    specs: [
      { label: "الحجم التقريبي", value: "5 – 6 سم" },
      { label: "حرارة الماء", value: "25 – 27° م" },
      { label: "مستوى العناية", value: "سهل" },
      { label: "حجم الحوض الموصى به", value: "15 – 30 لتر" },
    ],
  },

  // 2) تجهيز وتصميم أحواض مخصصة
  {
    id: "custom-rimless-aquascape",
    category: "tanks",
    nameAr: "تجهيز حوض ريملس نباتي فاخر",
    nameEn: "Bespoke Rimless Aquascape",
    priceSar: 2900,
    priceNote: "يبدأ من",
    badge: "تصميم خاص",
    available: true,
    image: "/images/custom-build.jpg",
    shortDesc: "حوض زجاج كريستال صافي بدون إطارات مع تصميم طبيعي متكامل وتركيب بالموقع.",
    fullDesc:
      "نصمّم وننفّذ لك حوضاً طبيعياً متكاملاً حسب مقاسات المساحة لديك (مجلس، صالة، أو مكتب) شامل الزجاج فائق النقاء، الإضاءة، الفلترة الصامتة، الديكور الطبيعي، ودورة تشغيل المياه.",
    specs: [
      { label: "نوع الزجاج", value: "Ultra-Clear Rimless" },
      { label: "المقاسات", value: "حسب الطلب (60 – 200 سم)" },
      { label: "التركيب والتسليم", value: "شامل التوصيل والتشغيل" },
      { label: "المتابعة", value: "دعم فني بعد التركيب" },
    ],
  },
  {
    id: "executive-nano-tank",
    category: "tanks",
    nameAr: "حوض مكتبي فاخر متكامل (نانو)",
    nameEn: "Executive Nano Aquarium",
    priceSar: 890,
    badge: "جاهز للتسليم",
    available: true,
    image: "/images/nano-tank.jpg",
    shortDesc: "حوض مدمج أنيق للمكاتب وغرف الجلوس مزوّد بفلتر مخفي وإضاءة دافئة.",
    fullDesc:
      "باقة متكاملة تشمل حوض زجاجي صافي مقاس 40 سم، إضاءة LED هادئة، فلتر صامت، طبقة تربة ونباتات طبيعية، مع إمكانية إضافة سمكة بيتا أو سرب تيترا.",
    specs: [
      { label: "المقاس", value: "40 × 25 × 28 سم" },
      { label: "الإضاءة", value: "LED طيف كامل" },
      { label: "الفلترة", value: "فلتر شلال صامت" },
      { label: "الصيانة", value: "سهلة جداً" },
    ],
  },

  // 3) نباتات طبيعية وديكور أحواض
  {
    id: "anubias-driftwood-set",
    category: "plants",
    nameAr: "طقم أنوبياس وبوسيفالاندرا على خشب طبيعي",
    nameEn: "Anubias & Driftwood Composition",
    priceSar: 165,
    badge: "بدون CO2",
    available: true,
    image: "/images/plants-decor.jpg",
    shortDesc: "قطعة فنية طبيعية جاهزة للوضع مباشرة في الحوض وتنمو بإضاءة متوسطة.",
    fullDesc:
      "نباتات أنوبياس وبوسيفالاندرا صحية وخالية من القواقع مثبّتة باحترافية على خشب دريفت وود معالج مسبقاً ليمنح حوضك منظراً طبيعياً فورياً دون الحاجة لنظام غاز CO2.",
    specs: [
      { label: "الإضاءة المطلوبة", value: "منخفضة – متوسطة" },
      { label: "الحاجة لـ CO2", value: "غير مطلوب" },
      { label: "المعالجة", value: "خشب منقوع ومعالج" },
      { label: "الأمان للأسماك", value: "آمن 100%" },
    ],
  },
  {
    id: "dragon-stone-kit",
    category: "plants",
    nameAr: "باقة صخور دراجون ستون وأخشاب نهرية",
    nameEn: "Dragon Stone & Natural Hardscape",
    priceSar: 210,
    available: true,
    image: "/images/plants-decor.jpg",
    shortDesc: "تشكيلة صخور طبيعية محفورة وأخشاب متفرعة لبناء تضاريس احترافية داخل الحوض.",
    fullDesc:
      "باقة منتقاة بعناية (5 كجم صخور دراجون ستون + قطعتين خشب طبيعي) لا تؤثر على عسر الماء (pH Neutral) ومثالية لتصميم الممرات والجبال المائية.",
    specs: [
      { label: "الوزن التقريبي", value: "5 كجم صخور + خشب" },
      { label: "تأثير على الماء", value: "متعادل (لا يرفع pH)" },
      { label: "التنظيف", value: "مغسولة وجاهزة" },
      { label: "الاستخدام", value: "أحواض 45 – 90 سم" },
    ],
  },

  // 4) مستلزمات وفلاتر وإضاءة وأعلاف
  {
    id: "rgb-aquascape-led",
    category: "gear",
    nameAr: "إضاءة LED RGB احترافية بتحكم ذكي",
    nameEn: "Pro RGB Aquascape LED Bar",
    priceSar: 420,
    badge: "الأفضل للألوان",
    available: true,
    image: "/images/equipment-gear.jpg",
    shortDesc: "هيكل ألمنيوم أسود مطفي يبرز ألوان الأسماك ويدعم نمو النباتات بتوقيت تلقائي.",
    fullDesc:
      "إضاءة LED احترافية بطيف ألوان كامل (WRGB) وتحكم عبر التطبيق لمحاكاة الشروق والغروب، تبرز لمعان الأسماك الذهبية والحمراء وتمنح الحوض مظهراً سينمائياً.",
    specs: [
      { label: "التحكم", value: "تطبيق جوال + مؤقت تلقائي" },
      { label: "الهيكل", value: "ألمنيوم أسود مطفي" },
      { label: "الطيف", value: "Full Spectrum WRGB" },
      { label: "الضمان", value: "سنة استبدال" },
    ],
  },
  {
    id: "silent-canister-lily",
    category: "gear",
    nameAr: "فلتر كانستر صامت + أنابيب زجاجية Lily Pipe",
    nameEn: "Silent Canister & Glass Lily Pipe",
    priceSar: 640,
    available: true,
    image: "/images/equipment-gear.jpg",
    shortDesc: "تنقية بيولوجية وميكانيكية عالية الكفاءة بصوت شبه معدوم ومظهر زجاجي أنيق.",
    fullDesc:
      "فلتر خارجي متعدد المراحل مع ميديا بيولوجية عالية المسامية وأنابيب زجاجية شفافة تحافظ على جمال الحوض بدون أنابيب بلاستيكية ظاهرة.",
    specs: [
      { label: "معدل الضخ", value: "1000 لتر / ساعة" },
      { label: "مستوى الصوت", value: "صامت جداً (< 28 dB)" },
      { label: "الملحقات", value: "ميديا بيولوجية + Lily Pipe" },
      { label: "مناسب لأحواض", value: "حتى 250 لتر" },
    ],
  },
];
