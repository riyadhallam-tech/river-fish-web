"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ExternalLink,
  Heart,
  Instagram,
  MessageCircle,
  Play,
} from "lucide-react";
import { assetPath, buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";
import { riverAudio } from "@/lib/audio";

gsap.registerPlugin(ScrollTrigger);

export interface InstagramPost {
  id: string;
  image: string;
  caption: string;
  tag: string;
  likes: string;
  isReel?: boolean;
  url?: string;
}

const featuredPosts: InstagramPost[] = [
  {
    id: "ig-1",
    image: "/images/aquascape-tank.jpg",
    caption: "توازن بيولوجي كامل بعد 30 يوماً من الزراعة — ماء صافي بدون تعكّر.",
    tag: "حوض ريملس 120 سم",
    likes: "1.4K",
    isReel: true,
  },
  {
    id: "ig-2",
    image: "/images/plants-decor.jpg",
    caption: "تثبيت نباتات الأنوبياس الصغيرة على جذور الخشب الطبيعي بدقة.",
    tag: "نباتات حية بدون CO2",
    likes: "980",
    isReel: true,
  },
  {
    id: "ig-3",
    image: "/images/custom-build.jpg",
    caption: "كواليس تجهيز وتركيب حوض بيولوجي مخصص لمجلس خاص.",
    tag: "تنفيذ حسب المقاس",
    likes: "2.1K",
    isReel: true,
  },
  {
    id: "ig-4",
    image: "/images/fish-discus.jpg",
    caption: "أسراب الديسكس النهرية وسط بيئتها النباتية الهادئة.",
    tag: "أسماك نهرية",
    likes: "1.7K",
  },
  {
    id: "ig-5",
    image: "/images/nano-tank.jpg",
    caption: "حوض نانو مكتبي مزروع بالكامل — لمسة طبيعة حية بجانب مكتبك.",
    tag: "أحواض نانو",
    likes: "860",
  },
  {
    id: "ig-6",
    image: "/images/fish-betta.jpg",
    caption: "بيتا ملكية وسط نباتات الكابومبا الطبيعية — ألوان زاهية بفضل جودة الماء.",
    tag: "بيتا ونباتات",
    likes: "1.2K",
  },
];

export default function InstagramShowcaseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.from(".ig-card", {
        y: 32,
        opacity: 0,
        scale: 0.96,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          once: true,
        },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="instagram"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-emerald-500/15 bg-[#06100E] py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(212,175,106,0.08),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(46,158,110,0.1),transparent_45%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Profile Header Bar */}
        <div className="glass-panel flex flex-col items-start justify-between gap-6 rounded-3xl border border-emerald-400/20 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-center gap-4">
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-gold-500 via-emerald-400 to-gold-200 p-[2px]">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-obsidian-950 p-1.5">
                <img
                  src={assetPath("/images/river-fish-logo.png")}
                  alt={siteConfig.brandNameAr}
                  className="h-full w-full object-contain mix-blend-screen"
                />
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                  <Instagram className="h-3.5 w-3.5" />
                  <span>{siteConfig.instagramHandle}</span>
                </span>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-200">
                  تحديثات يومية للأحواض
                </span>
              </div>
              <h2 className="mt-1 text-2xl font-black text-white sm:text-3xl">
                شاهد أعمالنا الحقيقية على{" "}
                <span className="text-gold-gradient">إنستغرام</span>
              </h2>
              <p className="mt-1 text-xs text-white/70 sm:text-sm">
                مقاطع ريلز لتجهيز الأحواض البيولوجية، وصول دفعات النباتات والأسماك،
                ونصائح العناية اليومية.
              </p>
            </div>
          </div>

          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => riverAudio.playChime(698.46)}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-l from-gold-400 to-emerald-400 px-6 py-3 text-xs font-black text-obsidian-950 shadow-lg transition hover:scale-105 sm:text-sm"
          >
            <Instagram className="h-4 w-4" />
            <span>تابعنا على إنستغرام</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* 6-Tile Real Photography Feed Grid */}
        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-3">
          {featuredPosts.map((post) => {
            const waUrl = buildWhatsAppUrl(
              `السلام عليكم، شاهدت هذا العمل في صفحة ريفر فيش (${post.tag}) وأرغب بتفاصيل أو تنفيذ حوض مشابه.`
            );
            return (
              <div
                key={post.id}
                className="ig-card group relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-obsidian-950 shadow-xl transition duration-500 hover:border-emerald-400/50"
              >
                <img
                  src={assetPath(post.image)}
                  alt={post.caption}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Top badges */}
                <div className="absolute top-3 right-3 left-3 flex items-center justify-between">
                  <span className="rounded-full bg-obsidian-950/75 px-2.5 py-1 text-[10px] font-bold text-gold-200 backdrop-blur-md">
                    {post.tag}
                  </span>
                  {post.isReel && (
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-obsidian-950/75 text-white backdrop-blur-md">
                      <Play className="h-3.5 w-3.5 fill-white" />
                    </span>
                  )}
                </div>

                {/* Hover & Bottom Info Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-obsidian-950 via-obsidian-950/55 to-transparent p-3.5 opacity-95 transition-opacity duration-300 sm:p-4">
                  <p className="line-clamp-2 text-xs leading-relaxed text-white/90 sm:text-sm">
                    {post.caption}
                  </p>

                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5">
                    <span className="inline-flex items-center gap-1 text-[11px] text-white/75">
                      <Heart className="h-3.5 w-3.5 text-rose-400" />
                      {post.likes}
                    </span>

                    <div className="flex items-center gap-2">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => riverAudio.playChime(783.99)}
                        className="inline-flex items-center gap-1 rounded-full bg-emerald-500/25 px-2.5 py-1 text-[10px] font-bold text-emerald-200 transition hover:bg-emerald-500 hover:text-obsidian-950 sm:text-[11px]"
                      >
                        <MessageCircle className="h-3 w-3" />
                        <span>اطلب مثله</span>
                      </a>

                      <a
                        href={post.url ?? siteConfig.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="فتح في إنستغرام"
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-obsidian-950/70 text-white/80 transition hover:border-gold-300 hover:text-gold-200"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
