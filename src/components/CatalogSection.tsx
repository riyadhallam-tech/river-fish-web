"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CheckCircle2,
  Eye,
  MessageCircle,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  CatalogItem,
  CategoryId,
  catalogItems,
  categories,
} from "@/data/catalog";
import { assetPath, buildWhatsAppUrl } from "@/data/siteConfig";
import { riverAudio } from "@/lib/audio";

gsap.registerPlugin(ScrollTrigger);

interface CatalogSectionProps {
  selectedCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
}

export default function CatalogSection({
  selectedCategory,
  onSelectCategory,
}: CatalogSectionProps) {
  const [query, setQuery] = useState("");
  const [activeItem, setActiveItem] = useState<CatalogItem | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const bgCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalogItems.filter((item) => {
      const matchCat =
        selectedCategory === "all" || item.category === selectedCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        item.nameAr.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  // Continuous ambient floating river particles behind catalog
  useEffect(() => {
    const canvas = bgCanvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = section.clientWidth;
    let h = section.clientHeight;
    const resize = () => {
      if (!canvas || !section) return;
      w = section.clientWidth;
      h = section.clientHeight;
      canvas.width = w;
      canvas.height = h;
    };
    resize();

    const particles = Array.from({ length: 42 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.2 + Math.random() * 2.8,
      vy: 0.25 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
      isGold: Math.random() > 0.45,
    }));

    window.addEventListener("resize", resize);
    let rafId = 0;
    let t = 0;
    const loop = () => {
      rafId = requestAnimationFrame(loop);
      t += 0.018;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.y -= p.vy;
        p.x += Math.sin(t + p.phase) * 0.35;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        ctx.fillStyle = p.isGold
          ? "rgba(212, 175, 106, 0.26)"
          : "rgba(40, 156, 148, 0.24)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    loop();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // GSAP staggered entrance animation whenever catalog scrolls into view or category changes
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const ctx = gsap.context(() => {
      const cards = grid.querySelectorAll(".catalog-card");
      if (cards.length === 0) return;
      gsap.fromTo(
        cards,
        { y: 38, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: grid,
            start: "top 86%",
            once: true,
          },
        }
      );
    }, grid);

    return () => ctx.revert();
  }, [selectedCategory, query]);

  const getItemWhatsAppUrl = (item: CatalogItem) => {
    const catLabel =
      categories.find((c) => c.id === item.category)?.label ?? "";
    const msg = `السلام عليكم، أرغب بطلب / الاستفسار عن:\n• الصنف: ${item.nameAr} (${item.nameEn})\n• القسم: ${catLabel}\n• السعر المعروض: ${
      item.priceNote ? `${item.priceNote} ` : ""
    }${item.priceSar} ر.س`;
    return buildWhatsAppUrl(msg);
  };

  return (
    <section
      id="catalog"
      ref={sectionRef}
      className="relative w-full overflow-hidden border-t border-gold-400/15 bg-obsidian-950 py-20 sm:py-28"
    >
      {/* Live drifting aquatic particles background */}
      <canvas
        ref={bgCanvasRef}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,106,0.09),transparent_55%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 text-xs tracking-[0.28em] text-gold-300/80">
              <Sparkles className="h-3.5 w-3.5 text-gold-400" />
              <span>CATALOG &amp; COLLECTIONS</span>
            </div>
            <h2 className="text-gold-gradient mt-2 text-3xl font-black sm:text-5xl">
              الأصناف والخدمات المتوفرة
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/70 sm:text-base">
              اختر القسم أو الصنف واضغط على «اطلب عبر واتساب» للتواصل المباشر
              وتأكيد التوفر والتوصيل.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-300/60" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث عن سمكة، حوض، فلتر..."
              className="w-full rounded-full border border-gold-400/25 bg-obsidian-900/90 py-2.5 pr-10 pl-4 text-sm text-white placeholder-white/40 outline-none transition focus:border-gold-400"
            />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2.5">
          {categories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  riverAudio.playChime(587.33);
                  onSelectCategory(cat.id);
                }}
                className={`rounded-full px-5 py-2.5 text-xs font-bold transition-all duration-300 sm:text-sm ${
                  active
                    ? "bg-gold-gradient text-obsidian-950 shadow-[0_6px_25px_rgba(212,175,106,0.3)]"
                    : "border border-gold-400/20 bg-obsidian-900/70 text-gold-200/80 hover:border-gold-400/50 hover:text-gold-200"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {filteredItems.length === 0 ? (
          <div className="glass-panel mt-12 rounded-2xl p-12 text-center">
            <p className="text-base text-gold-200">
              لا توجد نتائج مطابقة لبحثك حالياً.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                onSelectCategory("all");
              }}
              className="mt-4 rounded-full border border-gold-400/40 px-5 py-2 text-xs text-gold-300 hover:bg-gold-400/10"
            >
              عرض جميع الأصناف
            </button>
          </div>
        ) : (
          <div
            ref={gridRef}
            className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredItems.map((item) => (
              <article
                key={item.id}
                onMouseEnter={() => riverAudio.playChime(523.25)}
                className="catalog-card glass-panel group flex flex-col overflow-hidden rounded-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(212,175,106,0.14)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian-900">
                  <img
                    src={assetPath(item.image)}
                    alt={item.nameAr}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/20 to-transparent" />

                  {item.badge && (
                    <span className="absolute top-3 right-3 rounded-full border border-gold-300/40 bg-obsidian-950/80 px-3 py-1 text-[11px] font-bold text-gold-200 backdrop-blur-md">
                      {item.badge}
                    </span>
                  )}

                  {item.available && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-emerald-950/80 px-2.5 py-1 text-[11px] text-emerald-300 backdrop-blur-md">
                      <CheckCircle2 className="h-3 w-3" />
                      <span>متوفر</span>
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-white transition-colors group-hover:text-gold-200">
                        {item.nameAr}
                      </h3>
                      <p className="text-xs tracking-wide text-gold-300/65">
                        {item.nameEn}
                      </p>
                    </div>
                    <div className="shrink-0 text-left">
                      {item.priceNote && (
                        <span className="block text-[10px] text-white/50">
                          {item.priceNote}
                        </span>
                      )}
                      <span className="text-lg font-black text-gold-300">
                        {item.priceSar.toLocaleString("en-US")}{" "}
                        <span className="text-xs font-normal text-gold-200/75">
                          ر.س
                        </span>
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 flex-1 text-xs leading-relaxed text-white/75 sm:text-sm">
                    {item.shortDesc}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.specs.slice(0, 2).map((spec) => (
                      <span
                        key={spec.label}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-white/70"
                      >
                        <span className="text-gold-300/80">{spec.label}:</span>{" "}
                        {spec.value}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center gap-2.5 border-t border-gold-400/10 pt-4">
                    <a
                      href={getItemWhatsAppUrl(item)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => riverAudio.playChime(783.99)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gold-gradient px-4 py-2.5 text-xs font-bold text-obsidian-950 transition-transform duration-200 hover:scale-[1.02]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>اطلب عبر واتساب</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        riverAudio.playChime(659.25);
                        setActiveItem(item);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gold-400/30 bg-obsidian-900/80 px-3.5 py-2.5 text-xs font-semibold text-gold-200 transition hover:border-gold-300 hover:bg-gold-400/10"
                    >
                      <Eye className="h-4 w-4" />
                      <span>التفاصيل</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-gold-400/35 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              aria-label="إغلاق"
              className="absolute top-4 left-4 rounded-full border border-white/15 bg-obsidian-950/80 p-2 text-white/75 transition hover:border-gold-400 hover:text-gold-200"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl">
              <img
                src={assetPath(activeItem.image)}
                alt={activeItem.nameAr}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-black text-gold-200">
                  {activeItem.nameAr}
                </h3>
                <p className="text-xs tracking-wider text-gold-300/70">
                  {activeItem.nameEn}
                </p>
              </div>
              <div className="text-left">
                {activeItem.priceNote && (
                  <span className="block text-xs text-white/55">
                    {activeItem.priceNote}
                  </span>
                )}
                <span className="text-2xl font-black text-gold-300">
                  {activeItem.priceSar.toLocaleString("en-US")} ر.س
                </span>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-white/80">
              {activeItem.fullDesc}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {activeItem.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border border-gold-400/15 bg-obsidian-950/70 p-3"
                >
                  <p className="text-[11px] text-gold-300/75">{spec.label}</p>
                  <p className="mt-0.5 text-sm font-bold text-white">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={getItemWhatsAppUrl(activeItem)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gold-gradient px-6 py-3.5 text-sm font-bold text-obsidian-950 shadow-lg transition hover:scale-[1.01]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>اطلب هذا الصنف الآن عبر واتساب</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
