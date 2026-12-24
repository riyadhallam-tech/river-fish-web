"use client";

import { useMemo, useState } from "react";
import {
  Calculator,
  Droplets,
  Fish,
  Layers,
  Leaf,
  MessageCircle,
  Sun,
  Wind,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/data/siteConfig";
import { riverAudio } from "@/lib/audio";

type PlantLevel = "easy" | "dense";

const presets = [
  { label: "نانو مكتبي (40 سم)", l: 40, w: 25, h: 28 },
  { label: "متوسط (60 سم)", l: 60, w: 35, h: 36 },
  { label: "مجلس (90 سم)", l: 90, w: 45, h: 45 },
  { label: "صالة فاخر (120 سم)", l: 120, w: 50, h: 50 },
];

/**
 * حاسبة الحوض البيولوجي الذكية (مستوحاة من مشاريع حساب الأحواض مفتوحة المصدر على GitHub
 * مثل AquariumStockCalc و Aquascape Planner):
 * تحسب السعة باللتر، الوزن، أكياس التربة النشطة، قوة الفلتر، الإضاءة، والحمل البيولوجي الآمن
 * ثم تجهّز رسالة واتساب فورية بالمقاسات الدقيقة لطلب التنفيذ.
 */
export default function BioTankCalculatorSection() {
  const [lengthCm, setLengthCm] = useState(90);
  const [widthCm, setWidthCm] = useState(45);
  const [heightCm, setHeightCm] = useState(45);
  const [plantLevel, setPlantLevel] = useState<PlantLevel>("easy");

  const stats = useMemo(() => {
    const grossLiters = Math.round((lengthCm * widthCm * heightCm) / 1000);
    // Net water volume accounting for glass thickness, soil & hardscape (~85%)
    const netLiters = Math.max(10, Math.round(grossLiters * 0.85));
    // Approximate full weight (water + glass + soil + stones)
    const totalWeightKg = Math.round(grossLiters * 1.25);
    // Aquasoil liters needed for an ideal 6cm average sloped biological bed
    const soilDepthCm = plantLevel === "dense" ? 7 : 5.5;
    const soilLiters = Math.max(
      3,
      Math.round((lengthCm * widthCm * soilDepthCm) / 1000)
    );
    const soilBags9L = Math.max(1, Math.ceil(soilLiters / 9));
    // Biological filter turnover: 7x/hour for easy planted, 9x/hour for dense aquascape
    const filterLph =
      Math.ceil((grossLiters * (plantLevel === "dense" ? 9 : 7)) / 100) * 100;
    // Recommended WRGB LED power (Watts)
    const ledWatts = Math.max(
      12,
      Math.round(grossLiters * (plantLevel === "dense" ? 0.55 : 0.35))
    );
    // Safe biological stocking guideline (small-medium river fish like Tetras/Angels/Discus)
    const safeSmallFish = Math.max(4, Math.floor(netLiters / 5));
    const safeDiscusOrAngel = Math.max(1, Math.floor(netLiters / 35));

    return {
      grossLiters,
      netLiters,
      totalWeightKg,
      soilLiters,
      soilBags9L,
      filterLph,
      ledWatts,
      safeSmallFish,
      safeDiscusOrAngel,
    };
  }, [lengthCm, widthCm, heightCm, plantLevel]);

  const whatsappOrderUrl = buildWhatsAppUrl(
    `السلام عليكم، استخدمت حاسبة الحوض البيولوجي في موقع ريفر فيش وأرغب بتسعيرة تجهيز حوض بهذه المواصفات:\n` +
      `• المقاس: ${lengthCm} × ${widthCm} × ${heightCm} سم (${stats.grossLiters} لتر)\n` +
      `• كثافة النباتات: ${
        plantLevel === "dense" ? "مزروع كثيف احترافي" : "نباتات طبيعية سهلة (بدون CO2)"
      }\n` +
      `• التربة النشطة المقدرة: ~${stats.soilLiters} لتر (${stats.soilBags9L} كيس)\n` +
      `• الفلترة الموصى بها: ${stats.filterLph} لتر/ساعة | الإضاءة: ~${stats.ledWatts} واط`
  );

  return (
    <section
      id="calculator"
      className="relative overflow-hidden border-t border-emerald-500/15 bg-[#050D0B] py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_30%,rgba(46,158,110,0.12),transparent_50%),radial-gradient(circle_at_85%_70%,rgba(212,175,106,0.08),transparent_45%)]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-950/60 px-3.5 py-1 text-xs font-semibold text-emerald-300">
            <Calculator className="h-3.5 w-3.5" />
            <span>أداة تخطيط الحوض البيولوجي</span>
          </div>
          <h2 className="mt-3 text-3xl font-black text-white sm:text-5xl">
            احسب مواصفات{" "}
            <span className="text-gold-gradient">حوضك البيولوجي</span>
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-white/75 sm:text-base">
            أدخل مقاسات المساحة المتوفرة لديك لنحسب لك تلقائياً سعة الماء، كمية
            التربة البيولوجية، قوة الفلتر والإضاءة، وعدد الأسماك النهرية المناسب.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="glass-panel rounded-3xl border border-emerald-400/20 p-6 lg:col-span-5">
            <p className="text-xs font-bold text-gold-300">مقاسات جاهزة سريعة</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {presets.map((p) => {
                const active =
                  lengthCm === p.l && widthCm === p.w && heightCm === p.h;
                return (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      riverAudio.playChime(587.33);
                      setLengthCm(p.l);
                      setWidthCm(p.w);
                      setHeightCm(p.h);
                    }}
                    className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                      active
                        ? "bg-emerald-500/25 text-emerald-200 ring-1 ring-emerald-400/60"
                        : "border border-white/10 bg-white/[0.03] text-white/75 hover:border-emerald-400/40"
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 space-y-5 text-xs sm:text-sm">
              <div>
                <div className="mb-1.5 flex justify-between">
                  <span className="text-white/80">الطول (سم)</span>
                  <span className="font-mono font-bold text-gold-300">
                    {lengthCm} سم
                  </span>
                </div>
                <input
                  type="range"
                  min={30}
                  max={200}
                  step={5}
                  value={lengthCm}
                  onChange={(e) => setLengthCm(Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>

              <div>
                <div className="mb-1.5 flex justify-between">
                  <span className="text-white/80">العرض / العمق (سم)</span>
                  <span className="font-mono font-bold text-gold-300">
                    {widthCm} سم
                  </span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={80}
                  step={5}
                  value={widthCm}
                  onChange={(e) => setWidthCm(Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>

              <div>
                <div className="mb-1.5 flex justify-between">
                  <span className="text-white/80">الارتفاع (سم)</span>
                  <span className="font-mono font-bold text-gold-300">
                    {heightCm} سم
                  </span>
                </div>
                <input
                  type="range"
                  min={25}
                  max={75}
                  step={5}
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>
            </div>

            {/* Plant density selector */}
            <div className="mt-6">
              <p className="mb-2 text-xs font-bold text-gold-300">
                مستوى الزراعة والنباتات الحية
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPlantLevel("easy")}
                  className={`rounded-xl border p-3 text-right text-xs transition ${
                    plantLevel === "easy"
                      ? "border-emerald-400/70 bg-emerald-500/20 text-emerald-100"
                      : "border-white/10 bg-white/[0.02] text-white/70 hover:border-white/25"
                  }`}
                >
                  <span className="block font-bold">نباتات سهلة (بدون CO2)</span>
                  <span className="mt-0.5 block text-[11px] opacity-75">
                    أنوبياس، بوسيفالاندرا، صيانة خفيفة
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setPlantLevel("dense")}
                  className={`rounded-xl border p-3 text-right text-xs transition ${
                    plantLevel === "dense"
                      ? "border-emerald-400/70 bg-emerald-500/20 text-emerald-100"
                      : "border-white/10 bg-white/[0.02] text-white/70 hover:border-white/25"
                  }`}
                >
                  <span className="block font-bold">مزروع كثيف احترافي</span>
                  <span className="mt-0.5 block text-[11px] opacity-75">
                    سجاد أخضر كامل وإضاءة WRGB عالية
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Results Column */}
          <div className="glass-panel flex flex-col justify-between rounded-3xl border border-gold-400/25 p-6 lg:col-span-7">
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-obsidian-950/70 p-4">
                <Droplets className="h-4 w-4 text-emerald-400" />
                <p className="mt-2 text-[11px] text-white/60">السعة الإجمالية</p>
                <p className="mt-0.5 text-2xl font-black text-white">
                  {stats.grossLiters}{" "}
                  <span className="text-xs font-normal text-gold-300">لتر</span>
                </p>
                <p className="text-[10px] text-white/50">
                  الصافي ~{stats.netLiters} لتر • الوزن ~{stats.totalWeightKg} كجم
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-obsidian-950/70 p-4">
                <Layers className="h-4 w-4 text-gold-400" />
                <p className="mt-2 text-[11px] text-white/60">
                  التربة البيولوجية
                </p>
                <p className="mt-0.5 text-2xl font-black text-white">
                  {stats.soilLiters}{" "}
                  <span className="text-xs font-normal text-gold-300">لتر</span>
                </p>
                <p className="text-[10px] text-white/50">
                  يعادل {stats.soilBags9L} كيس (9 لتر)
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-obsidian-950/70 p-4">
                <Wind className="h-4 w-4 text-emerald-300" />
                <p className="mt-2 text-[11px] text-white/60">قوة الفلترة</p>
                <p className="mt-0.5 text-2xl font-black text-white">
                  {stats.filterLph}{" "}
                  <span className="text-xs font-normal text-gold-300">
                    لتر/س
                  </span>
                </p>
                <p className="text-[10px] text-white/50">
                  فلتر خارجي صامت بميديا بيولوجية
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-obsidian-950/70 p-4">
                <Sun className="h-4 w-4 text-amber-300" />
                <p className="mt-2 text-[11px] text-white/60">
                  إضاءة WRGB الموصى بها
                </p>
                <p className="mt-0.5 text-2xl font-black text-white">
                  ~{stats.ledWatts}{" "}
                  <span className="text-xs font-normal text-gold-300">واط</span>
                </p>
                <p className="text-[10px] text-white/50">
                  طيف كامل لنمو النباتات الحية
                </p>
              </div>

              <div className="col-span-2 rounded-2xl border border-emerald-400/20 bg-emerald-950/30 p-4">
                <div className="flex items-center gap-2">
                  <Fish className="h-4 w-4 text-emerald-300" />
                  <Leaf className="h-4 w-4 text-gold-300" />
                  <p className="text-xs font-bold text-emerald-200">
                    التوازن البيولوجي المقترح للأسماك النهرية
                  </p>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-white/80 sm:text-sm">
                  يستوعب هذا الحوض بأمان حتى{" "}
                  <strong className="text-gold-300">
                    {stats.safeSmallFish} سمكة سرب صغيرة
                  </strong>{" "}
                  (مثل كاردينال تيترا) أو{" "}
                  <strong className="text-gold-300">
                    {stats.safeDiscusOrAngel} أسماك متوسطة/كبيرة
                  </strong>{" "}
                  (مثل ديسكس أو أنجل فيش) مع الحفاظ على نقاء الماء.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row">
              <p className="text-xs text-white/65">
                هل المقاس جاهز؟ أرسله مباشرة لفريق ريفر فيش لتجهيز عرض سعر مخصص.
              </p>
              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => riverAudio.playChime(783.99)}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gold-gradient px-6 py-3 text-xs font-black text-obsidian-950 shadow-lg transition hover:scale-105 sm:text-sm"
              >
                <MessageCircle className="h-4 w-4" />
                <span>أرسل المقاسات عبر واتساب</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
