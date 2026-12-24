"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Clock, MapPin, MessageCircle } from "lucide-react";
import { assetPath, buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const ctx = gsap.context(() => {
      gsap.from(card, {
        y: 40,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 88%",
          once: true,
        },
      });
    }, card);
    return () => ctx.revert();
  }, []);

  return (
    <footer
      id="contact"
      className="border-t border-gold-400/20 bg-obsidian-950 pt-16 pb-10"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div
          ref={cardRef}
          className="glass-panel flex flex-col items-center justify-between gap-8 rounded-3xl p-8 text-center md:flex-row md:p-10 md:text-right"
        >
          <div className="flex flex-col items-center gap-4 md:flex-row">
            <img
              src={assetPath("/images/river-fish-logo.png")}
              alt={siteConfig.brandNameAr}
              className="h-20 w-20 object-contain mix-blend-screen"
            />
            <div>
              <h3 className="text-gold-gradient text-2xl font-black">
                جاهز لتجهيز حوضك أو اختيار أسماكك؟
              </h3>
              <p className="mt-1 max-w-md text-sm text-white/75">
                تواصل معنا مباشرة عبر واتساب للاستشارة المجانية، مقاسات الأحواض
                المخصصة، أو معرفة أحدث الدفعات المتوفرة اليوم.
              </p>
            </div>
          </div>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-gold-gradient px-8 py-4 text-sm font-bold text-obsidian-950 shadow-[0_10px_35px_rgba(212,175,106,0.3)] transition hover:scale-105"
          >
            <MessageCircle className="h-5 w-5" />
            <span>تواصل عبر واتساب الآن</span>
          </a>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-gold-400" />
              {siteConfig.city}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-gold-400" />
              {siteConfig.workingHours}
            </span>
          </div>

          <p>
            © {new Date().getFullYear()} {siteConfig.brandNameAr} (
            {siteConfig.brandNameEn}) — جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
