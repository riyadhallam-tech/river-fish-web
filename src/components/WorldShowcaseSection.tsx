"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, Sparkles } from "lucide-react";
import { CategoryId } from "@/data/catalog";
import { assetPath } from "@/data/siteConfig";
import { riverAudio } from "@/lib/audio";

gsap.registerPlugin(ScrollTrigger);

interface WorldShowcaseSectionProps {
  id: string;
  worldIndex: string;
  titleAr: string;
  titleEn: string;
  caption: string;
  description: string;
  image: string;
  secondaryImage?: string;
  accentHex: string;
  targetCategory: CategoryId;
  onExplore: (cat: CategoryId) => void;
}

/**
 * قسم عرض بالصور الحقيقية 100% مع حركة Parallax وسلاسة GSAP ScrollTrigger
 */
export default function WorldShowcaseSection({
  id,
  worldIndex,
  titleAr,
  titleEn,
  caption,
  description,
  image,
  secondaryImage,
  targetCategory,
  onExplore,
}: WorldShowcaseSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const textColRef = useRef<HTMLDivElement | null>(null);
  const photoCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.04, yPercent: -5 },
          {
            scale: 1.14,
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9,
            },
          }
        );
      }

      if (textColRef.current) {
        gsap.from(textColRef.current.children, {
          y: 34,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 76%",
            once: true,
          },
        });
      }

      if (photoCardRef.current) {
        gsap.fromTo(
          photoCardRef.current,
          { y: 45, scale: 0.95, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 78%",
              once: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      className="relative flex min-h-[78vh] w-full items-center justify-center overflow-hidden border-t border-emerald-500/15 py-20"
    >
      {/* Subtle real photo parallax backdrop */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20 blur-[2px] will-change-transform"
        style={{ backgroundImage: `url(${assetPath(image)})` }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06100E] via-[#06100E]/75 to-[#06100E]" />

      <div className="relative z-20 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12">
        {/* Text side */}
        <div
          ref={textColRef}
          className="order-2 text-right lg:order-1 lg:col-span-6"
        >
          <div className="mb-3 inline-flex items-center gap-2 text-xs tracking-[0.22em] text-emerald-300/85">
            <span>{worldIndex}</span>
            <span className="h-px w-8 bg-emerald-400/45" />
            <span>{titleEn}</span>
          </div>

          <h2 className="text-gold-gradient text-3xl font-black sm:text-5xl">
            {titleAr}
          </h2>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
            {description}
          </p>

          <div className="mt-4 inline-flex items-center gap-2 text-xs text-emerald-300/80">
            <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
            <span>تصوير حقيقي لأحواض مزروعة ونباتات طبيعية</span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => {
                riverAudio.playChime(783.99);
                onExplore(targetCategory);
              }}
              className="group inline-flex items-center gap-2.5 rounded-full border border-emerald-400/50 bg-emerald-950/60 px-6 py-3 text-sm font-bold text-emerald-200 backdrop-blur-md transition-all duration-300 hover:border-emerald-300 hover:bg-emerald-500/20"
            >
              <span>استعرض هذا القسم في الكتالوج</span>
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            </button>
          </div>

          <p className="mt-7 font-serif text-sm italic text-gold-300/65">
            {caption}
          </p>
        </div>

        {/* Crisp Real Photography Showcase Frame */}
        <div
          ref={photoCardRef}
          className="order-1 lg:order-2 lg:col-span-6"
        >
          <div
            onClick={() => {
              riverAudio.playChime(783.99);
              onExplore(targetCategory);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") onExplore(targetCategory);
            }}
            className="group relative cursor-pointer overflow-hidden rounded-3xl border border-emerald-400/25 bg-obsidian-950 p-2 shadow-[0_24px_70px_rgba(0,0,0,0.7)] transition duration-500 hover:border-emerald-300/55"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
              <img
                src={assetPath(secondaryImage ?? image)}
                alt={titleAr}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/60 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
