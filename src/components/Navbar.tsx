"use client";

import { MessageCircle } from "lucide-react";
import { assetPath, buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";

export default function Navbar() {
  return (
    <header className="fixed top-0 right-0 left-0 z-40 border-b border-emerald-400/15 bg-[#06100E]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
        <a href="#hero" className="flex items-center gap-3">
          <img
            src={assetPath("/images/river-fish-logo.png")}
            alt={siteConfig.brandNameAr}
            className="h-10 w-10 object-contain mix-blend-screen sm:h-11 sm:w-11"
          />
          <div className="leading-tight">
            <span className="block text-base font-black text-gold-200">
              {siteConfig.brandNameAr}
            </span>
            <span className="block text-[10px] tracking-[0.28em] text-emerald-300/75">
              {siteConfig.brandNameEn}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 text-sm text-white/80 md:flex">
          <a href="#bio-tank" className="transition hover:text-emerald-300">
            الحوض البيولوجي
          </a>
          <a href="#calculator" className="transition hover:text-emerald-300">
            حاسبة الحوض
          </a>
          <a href="#world-tanks" className="transition hover:text-emerald-300">
            الأحواض المزروعة
          </a>
          <a href="#world-plants" className="transition hover:text-emerald-300">
            النباتات الطبيعية
          </a>
          <a href="#catalog" className="transition hover:text-gold-300">
            الكتالوج والأسعار
          </a>
          <a href="#instagram" className="transition hover:text-emerald-300">
            إنستغرام
          </a>
        </nav>

        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-emerald-400/45 bg-emerald-500/15 px-4 py-2 text-xs font-bold text-emerald-200 transition hover:bg-emerald-500 hover:text-obsidian-950 sm:text-sm"
        >
          <MessageCircle className="h-4 w-4" />
          <span>واتساب مباشر</span>
        </a>
      </div>
    </header>
  );
}
