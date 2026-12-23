"use client";

import { useState } from "react";
import { MessageCircle, Volume2, VolumeX } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/siteConfig";
import { riverAudio } from "@/lib/audio";

export default function FloatingActions() {
  const [soundOn, setSoundOn] = useState(false);

  const toggleSound = () => {
    const next = riverAudio.toggle();
    setSoundOn(next);
  };

  return (
    <div className="fixed bottom-5 left-5 z-40 flex flex-col items-center gap-3">
      {/* Ambient underwater sound toggle */}
      <button
        type="button"
        onClick={toggleSound}
        aria-label={soundOn ? "كتم الصوت المائي" : "تشغيل الصوت المائي"}
        title={soundOn ? "كتم الصوت المائي" : "تشغيل الصوت المائي"}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/40 bg-obsidian-950/85 text-gold-200 shadow-lg backdrop-blur-md transition hover:scale-105 hover:border-gold-300"
      >
        {soundOn ? (
          <Volume2 className="h-4 w-4 text-gold-300" />
        ) : (
          <VolumeX className="h-4 w-4 text-white/60" />
        )}
      </button>

      {/* Floating WhatsApp CTA */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل عبر واتساب"
        className="flex h-13 w-13 items-center justify-center rounded-full bg-emerald-500 p-3.5 text-white shadow-[0_8px_30px_rgba(16,185,129,0.45)] transition hover:scale-110 hover:bg-emerald-400"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}
