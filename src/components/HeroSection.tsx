"use client";

import { useState } from "react";
import {
  ArrowDown,
  Fish,
  Layers,
  Leaf,
  MessageCircle,
  Sparkles,
  Sun,
} from "lucide-react";
import { assetPath, buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";
import { CategoryId } from "@/data/catalog";
import { riverAudio } from "@/lib/audio";

interface HeroSectionProps {
  onSelectCategory: (cat: CategoryId) => void;
}

type BioLayerKey = "all" | "light" | "plants" | "soil" | "fish";

const layerInfos: {
  key: BioLayerKey;
  label: string;
  icon: typeof Leaf;
  note: string;
  pinPos?: { top: string; left: string };
}[] = [
  {
    key: "all",
    label: "الحوض كاملاً",
    icon: Sparkles,
    note: "حوض ريملس بيولوجي طبيعي يعمل كنظام بيئي متكامل ومتوازن بذاته.",
  },
  {
    key: "light",
    label: "الإضاءة WRGB",
    icon: Sun,
    note: "وحدة إضاءة طيفية تحاكي ضوء الشمس الطبيعي لنمو النباتات وإبراز ألوان الأسماك.",
    pinPos: { top: "17%", left: "50%" },
  },
  {
    key: "plants",
    label: "النباتات والأكسجين",
    icon: Leaf,
    note: "نباتات مائية حية تمتص النترات وتنتج الأكسجين النقي وتمنع الطحالب طبيعياً.",
    pinPos: { top: "52%", left: "36%" },
  },
  {
    key: "soil",
    label: "التربة البيولوجية",
    icon: Layers,
    note: "تربة نشطة (Aquasoil) تحتضن البكتيريا النافعة لتنقية الماء ومنع أي روائح.",
    pinPos: { top: "82%", left: "55%" },
  },
  {
    key: "fish",
    label: "الماء والأسماك النهرية",
    icon: Fish,
    note: "مياه عذبة صافية كالكريستال تمنح الأسماك النهرية بيئة هادئة وصحية.",
    pinPos: { top: "58%", left: "74%" },
  },
];

export default function HeroSection({ onSelectCategory }: HeroSectionProps) {
  const [activeLayer, setActiveLayer] = useState<BioLayerKey>("all");
  const [lightingMode, setLightingMode] = useState<
    "day" | "growth" | "evening"
  >("day");

  const activeNote =
    layerInfos.find((l) => l.key === activeLayer)?.note ?? layerInfos[0].note;

  const jumpToCatalog = (cat: CategoryId) => {
    riverAudio.playChime(659.25);
    onSelectCategory(cat);
    const el = document.getElementById("catalog");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const photoFilterClass =
    lightingMode === "growth"
      ? "brightness-110 saturate-125 contrast-105"
      : lightingMode === "evening"
      ? "brightness-75 sepia-[0.22] contrast-110"
      : "brightness-100 saturate-105";

  const photoFocusStyle =
    activeLayer === "light"
      ? { transform: "scale(1.09) translateY(4%)" }
      : activeLayer === "plants"
      ? { transform: "scale(1.12) translate(4%, -2%)" }
      : activeLayer === "soil"
      ? { transform: "scale(1.1) translateY(-6%)" }
      : activeLayer === "fish"
      ? { transform: "scale(1.1) translate(-5%, -2%)" }
      : { transform: "scale(1.02)" };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#06100E] pt-20 pb-10"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(46,158,110,0.16),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(212,175,106,0.09),transparent_60%)]" />

      {/* Top Headline */}
      <div className="relative z-20 mx-auto max-w-4xl px-5 pt-3 text-center sm:pt-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-950/60 px-4 py-1 text-xs font-semibold text-emerald-300 backdrop-blur-md">
          <Leaf className="h-3.5 w-3.5" />
          <span>أحواض بيولوجية مزروعة طبيعياً • {siteConfig.brandNameAr}</span>
        </div>

        <h1 className="mt-3 text-3xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
          أحواض نباتية{" "}
          <span className="text-gold-gradient">بيولوجية متوازنة</span>
        </h1>

        <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-white/75 sm:text-base">
          نصمّم وننفّذ أحواض ريملس فاخرة بنباتات حية وتربة بيولوجية نشطة تصنع
          الأكسجين وتنقّي الماء طبيعياً لأسماكك النهرية بأقل صيانة ممكنة.
        </p>
      </div>

      {/* Centerpiece: 100% Real High-Res Rimless Planted Aquarium Photograph + Interactive Hotspots */}
      <div className="relative z-10 mx-auto my-5 w-full max-w-5xl px-4 sm:px-6">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-emerald-400/30 bg-obsidian-950 shadow-[0_30px_90px_rgba(0,0,0,0.75)] sm:aspect-[16/9]">
          <img
            src={assetPath("/images/aquascape-tank.jpg")}
            alt="حوض ريملس بيولوجي مزروع بنباتات طبيعية حية"
            style={photoFocusStyle}
            className={`h-full w-full object-cover transition-all duration-700 ease-out ${photoFilterClass}`}
          />

          {/* Soft vignette for clean legibility */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06100E]/70 via-transparent to-[#06100E]/20" />

          {/* Lighting Mode Switcher */}
          <div className="absolute top-3 left-3 z-20 flex items-center gap-1 rounded-full border border-white/15 bg-obsidian-950/80 p-1 text-[11px] backdrop-blur-md">
            {(
              [
                ["day", "نهاري"],
                ["growth", "نمو النبات"],
                ["evening", "مسائي"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  riverAudio.playChime(587.33);
                  setLightingMode(key);
                }}
                className={`rounded-full px-2.5 py-1 font-semibold transition ${
                  lightingMode === key
                    ? "bg-emerald-500/35 text-emerald-100"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Interactive Biological Layer Hotspot Pins directly on the Real Aquarium Photo */}
          {layerInfos
            .filter((l) => l.pinPos)
            .map((layer) => {
              const isSelected = activeLayer === layer.key;
              return (
                <button
                  key={layer.key}
                  type="button"
                  onClick={() => {
                    riverAudio.playChime(698.46);
                    setActiveLayer(isSelected ? "all" : layer.key);
                  }}
                  style={{
                    top: layer.pinPos!.top,
                    left: layer.pinPos!.left,
                  }}
                  className="group absolute z-20 -translate-x-1/2 -translate-y-1/2"
                  aria-label={layer.label}
                >
                  <span
                    className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold shadow-xl backdrop-blur-md transition-all duration-300 ${
                      isSelected
                        ? "scale-110 border-emerald-300 bg-emerald-500 text-obsidian-950"
                        : "border-white/35 bg-obsidian-950/75 text-white hover:scale-105 hover:border-emerald-300"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isSelected
                          ? "bg-obsidian-950"
                          : "animate-pulse bg-emerald-400"
                      }`}
                    />
                    <span className="hidden sm:inline">{layer.label}</span>
                  </span>
                </button>
              );
            })}
        </div>
      </div>

      {/* Bottom Interactive Layer Pills + Live Note + Primary CTAs */}
      <div className="relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center px-5 text-center">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {layerInfos.map((layer) => {
            const Icon = layer.icon;
            const active = activeLayer === layer.key;
            return (
              <button
                key={layer.key}
                type="button"
                onClick={() => {
                  riverAudio.playChime(659.25);
                  setActiveLayer(layer.key);
                }}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
                  active
                    ? "border-emerald-400/70 bg-emerald-500/20 text-emerald-200 shadow-[0_0_20px_rgba(46,158,110,0.25)]"
                    : "border-white/15 bg-obsidian-950/70 text-white/75 hover:border-emerald-400/40 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{layer.label}</span>
              </button>
            );
          })}
        </div>

        <p className="mt-3 min-h-[1.5rem] text-xs font-medium text-emerald-200/90 sm:text-sm">
          {activeNote}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => jumpToCatalog("tanks")}
            className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-3 text-xs font-bold text-obsidian-950 shadow-[0_10px_30px_rgba(212,175,106,0.3)] transition hover:scale-105 sm:px-7 sm:text-sm"
          >
            <span>تصفح الأحواض والنباتات</span>
            <ArrowDown className="h-4 w-4" />
          </button>

          <a
            href={buildWhatsAppUrl(
              "السلام عليكم، أرغب بالاستفسار عن تصميم وتجهيز حوض بيولوجي مزروع من ريفر فيش."
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => riverAudio.playChime(783.99)}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-400/45 bg-emerald-950/60 px-6 py-3 text-xs font-bold text-emerald-200 backdrop-blur-md transition hover:border-emerald-300 hover:bg-emerald-500/20 sm:px-7 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4 text-emerald-400" />
            <span>استشارة حوض بيولوجي عبر واتساب</span>
          </a>
        </div>
      </div>
    </section>
  );
}
