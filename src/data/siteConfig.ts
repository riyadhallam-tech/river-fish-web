/**
 * ملف إعدادات موقع ريفر فيش (RIVER FISH)
 * عدّل رقم الواتساب والمدينة وأوقات العمل هنا فقط وسيتحدث الموقع بالكامل تلقائياً.
 */
export const siteConfig = {
  brandNameAr: "ريفر فيش",
  brandNameEn: "RIVER FISH",
  tagline: "عوالم المياه العذبة الفاخرة",
  description:
    "متخصصون في أسماك الزينة النهرية والنادرة، وتصميم وتجهيز الأحواض الطبيعية المخصصة، والنباتات الحية والمستلزمات الاحترافية.",

  // ضع رقم الواتساب بصيغة دولية بدون علامة + (مثال للسعودية: 9665XXXXXXXX)
  whatsappNumber: "966500000000",

  // نص الرسالة الافتراضية عند الضغط على زر الواتساب العام
  defaultWhatsAppMessage:
    "السلام عليكم، أرغب بالاستفسار عن الأسماك وتجهيز الأحواض المتوفرة لدى ريفر فيش.",

  // معلومات التواصل والفرع
  city: "الرياض — المملكة العربية السعودية",
  workingHours: "يومياً من 4:00 عصراً حتى 11:30 مساءً",
  instagramHandle: "@riverfish.sa",
  instagramUrl: "https://instagram.com/",
  tiktokUrl: "https://tiktok.com/",
} as const;

/**
 * ينشئ رابط واتساب جاهز برسالة مخصصة للصنف أو الاستفسار
 */
export function buildWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(
    customMessage ?? siteConfig.defaultWhatsAppMessage
  );
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}
