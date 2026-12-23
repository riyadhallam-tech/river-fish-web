"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * بوابة انتقالية سينمائية بحلقات ذهبية متحدة المركز تتسع مع التمرير (GSAP ScrollTrigger)
 * تمنح إحساس الغوص للأمام نحو قسم الكتالوج والأصناف.
 */
export default function PortalDivider() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const ringsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const rings = ringsRef.current;
    if (!container || !rings) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        rings,
        { scale: 0.72, opacity: 0.35, rotate: -18 },
        {
          scale: 1.32,
          opacity: 1,
          rotate: 22,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex h-56 w-full items-center justify-center overflow-hidden bg-obsidian-950 sm:h-72"
    >
      <div
        ref={ringsRef}
        className="pointer-events-none relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80"
      >
        <div className="absolute inset-0 rounded-full border border-gold-400/20" />
        <div className="absolute inset-6 rounded-full border border-dashed border-gold-400/35" />
        <div className="absolute inset-14 rounded-full border border-river-400/35" />
        <div className="absolute inset-24 rounded-full border border-gold-300/45 shadow-[0_0_50px_rgba(212,175,106,0.22)]" />
      </div>

      <div className="relative z-10 text-center">
        <p className="text-[11px] tracking-[0.4em] text-gold-300/75">
          RIVER FISH GALLERY
        </p>
        <p className="mt-1 font-serif text-xl text-gold-200 sm:text-2xl">
          اختر عالمك المائي الآن
        </p>
      </div>
    </div>
  );
}
