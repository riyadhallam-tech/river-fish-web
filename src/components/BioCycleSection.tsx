"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Check,
  Droplets,
  Fish,
  Layers,
  Leaf,
  Sparkles,
  Sun,
  X,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const bioSteps = [
  {
    step: "01",
    title: "التربة النشطة والبكتيريا النافعة",
    subtitle: "Active Aquasoil & Bio-Filter",
    icon: Layers,
    desc: "تبدأ الدورة من القاع؛ حيث تستوطن ملايين البكتيريا النافعة داخل التربة النشطة والميديا البيولوجية، فتفكّك فضلات الأسماك وتحوّلها تلقائياً من أمونيا ضارة إلى مغذّيات آمنة.",
    highlight: "تمنع الروائح والعكارة بشكل طبيعي",
  },
  {
    step: "02",
    title: "النباتات الحية (الرئة الطبيعية للحوض)",
    subtitle: "Live Plants & Oxygen Pearling",
    icon: Leaf,
    desc: "تمتص النباتات الحية (مثل الأنوبياس والبوسيفالاندرا والفاليسنيريا) النترات الناتجة كغذاء لها، وتطلق بالمقابل فقاعات أكسجين نقي (Pearling) وتمنع نمو الطحالب المزعجة.",
    highlight: "نقاء مستمر وأكسجين متجدد طوال اليوم",
  },
  {
    step: "03",
    title: "الإضاءة الطيفية WRGB والفلترة الصامتة",
    subtitle: "Balanced Light & Gentle Flow",
    icon: Sun,
    desc: "إضاءة مخصصة تحاكي طيف الشمس الطبيعي لدعم البناء الضوئي للنباتات وإبراز ألوان الأسماك، مع فلتر خارجي صامت يحرّك الماء بلطف دون إزعاج.",
    highlight: "تشغيل تلقائي ومؤقت يومي بدون عناء",
  },
  {
    step: "04",
    title: "الأسماك النهرية في بيئتها الطبيعية",
    subtitle: "Thriving Freshwater Fish",
    icon: Fish,
    desc: "تعيش الأسماك النهرية (ديسكس، أنجل، تيترا، أروانا) وسط النباتات والأخشاب الطبيعية بأقل توتر وأعلى مناعة وألوان زاهية مقارنة بالأحواض التقليدية.",
    highlight: "صحة أعلى وعمر أطول للأسماك",
  },
];

const comparisons = [
  {
    feature: "نقاء الماء والرائحة",
    bio: "ماء صافي كالكريستال بدون رائحة بفضل التوازن البيولوجي",
    traditional: "يتعكّر بسرعة ويحتاج غسيل وتغيير ماء متكرر",
  },
  {
    feature: "الصيانة الدورية",
    bio: "صيانة خفيفة وسريعة (تغيير جزئي بسيط كل 10–14 يوم)",
    traditional: "تنظيف مرهق ومتكرر للأحجار والديكور البلاستيكي",
  },
  {
    feature: "صحة الأسماك وألوانها",
    bio: "بيئة طبيعية هادئة تقلل التوتر والنفوق وتبرز الألوان",
    traditional: "تقلبات مستمرة في جودة الماء تسبب إجهاد الأسماك",
  },
  {
    feature: "المظهر الجمالي",
    bio: "لوحة طبيعية حية تنمو وتتجدد في مجلسك أو مكتبك",
    traditional: "ديكور صناعي جامد يتراكم عليه الأوساخ والطحالب",
  },
];

export default function BioCycleSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.from(".bio-animate", {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 78%",
          once: true,
        },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="bio-tank"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-emerald-500/15 bg-[#06100E] py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(46,158,110,0.12),transparent_50%),radial-gradient(circle_at_15%_85%,rgba(212,175,106,0.08),transparent_45%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="bio-animate max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-950/50 px-3.5 py-1 text-xs font-semibold text-emerald-300">
            <Droplets className="h-3.5 w-3.5" />
            <span>فكرة الحوض البيولوجي المتوازن</span>
          </div>
          <h2 className="mt-4 text-3xl font-black text-white sm:text-5xl">
            ليس مجرد صندوق زجاجي…{" "}
            <span className="text-gold-gradient">بل نظام بيئي حيّ</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
            في «ريفر فيش» نبني أحواضاً بيولوجية تحاكي الأنهار الطبيعية؛ حيث تتكامل
            التربة النشطة والنباتات الحية والبكتيريا النافعة لتصنع بيئة نظيفة
            ومستقرة تعيش فيها الأسماك بصحة وجمال لسنوات.
          </p>
        </div>

        {/* 4 Interactive Biological Cycle Steps */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {bioSteps.map((item, idx) => {
            const Icon = item.icon;
            const isActive = activeIdx === idx;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`bio-animate group rounded-2xl border p-6 text-right transition-all duration-300 ${
                  isActive
                    ? "border-emerald-400/60 bg-emerald-950/40 shadow-[0_16px_45px_rgba(46,158,110,0.16)]"
                    : "border-white/10 bg-white/[0.02] hover:border-emerald-400/35 hover:bg-emerald-950/20"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl transition ${
                      isActive
                        ? "bg-emerald-500/25 text-emerald-300"
                        : "bg-white/5 text-gold-300"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs text-emerald-300/65">
                    {item.step}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-[11px] tracking-wide text-emerald-300/70">
                  {item.subtitle}
                </p>

                <p className="mt-3 text-xs leading-relaxed text-white/75 sm:text-sm">
                  {item.desc}
                </p>

                <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                  <Sparkles className="h-3 w-3" />
                  <span>{item.highlight}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Comparison: Biological Tank vs Traditional Tank */}
        <div className="bio-animate glass-panel mt-14 overflow-hidden rounded-3xl border border-emerald-400/20 p-6 sm:p-8">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <h3 className="text-xl font-black text-white sm:text-2xl">
              الفرق بين{" "}
              <span className="text-emerald-300">الحوض البيولوجي الطبيعي</span>{" "}
              والحوض التقليدي
            </h3>
            <span className="text-xs text-gold-300/80">
              لماذا يختار عملاؤنا الأحواض المزروعة؟
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {comparisons.map((row) => (
              <div
                key={row.feature}
                className="rounded-2xl border border-white/10 bg-obsidian-950/60 p-4"
              >
                <p className="text-xs font-bold text-gold-300">{row.feature}</p>
                <div className="mt-3 space-y-2 text-xs sm:text-sm">
                  <div className="flex items-start gap-2 text-emerald-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{row.bio}</span>
                  </div>
                  <div className="flex items-start gap-2 text-white/50">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-400/70" />
                    <span>{row.traditional}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
