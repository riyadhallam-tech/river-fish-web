/**
 * ملف إعدادات موقع ريفر فيش (RIVER FISH)
 * عدّل رقم الواتساب والمدينة وأوقات العمل هنا فقط وسيتحدث الموقع بالكامل تلقائياً.
 */
export const siteConfig = {
  brandNameAr: "ريفر فيش",
  brandNameEn: "RIVER FISH",
  tagline: "عوالم المياه العذبة الفاخرة",
  description:
    "متخصصون في الأحواض البيولوجية المزروعة، والنباتات المائية الحية، وأسماك الزينة النهرية، وتجهيز الأحواض الطبيعية المخصصة.",

  // ضع رقم الواتساب بصيغة دولية بدون علامة + (مثال للسعودية: 9665XXXXXXXX)
  whatsappNumber: "966559229211",

  // نص الرسالة الافتراضية عند الضغط على زر الواتساب العام
  defaultWhatsAppMessage:
    "السلام عليكم، أرغب بالاستفسار عن الأحواض البيولوجية والنباتات والأسماك المتوفرة لدى ريفر فيش.",

  // معلومات التواصل والفرع
  city: "الرياض — المملكة العربية السعودية",
  workingHours: "يومياً من 4:00 عصراً حتى 11:30 مساءً",
  instagramHandle: "@s_river_fish",
  instagramUrl: "https://www.instagram.com/s_river_fish/",
  tiktokUrl: "https://tiktok.com/",
} as const;

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * يضبط مسار الصور تلقائياً سواء على الجذر أو على GitHub Pages (/river-fish-web)
 */
export function assetPath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}

/**
 * ينشئ رابط واتساب جاهز برسالة مخصصة للصنف أو الاستفسار
 */
export function buildWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(
    customMessage ?? siteConfig.defaultWhatsAppMessage
  );
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}
