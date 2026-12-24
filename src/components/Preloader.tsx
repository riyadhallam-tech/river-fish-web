"use client";

import { useEffect, useState } from "react";
import { assetPath, siteConfig } from "@/data/siteConfig";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    let frameId = 0;
    const start = performance.now();
    const duration = 1350;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setFading(true);
        setTimeout(() => {
          onComplete();
        }, 550);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-obsidian-950 transition-opacity duration-500 ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Warm atmospheric radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(212,175,106,0.16),transparent_45%),radial-gradient(circle_at_25%_80%,rgba(23,110,104,0.14),transparent_45%)]" />

      {/* Concentric geometric rings inspired by EPOCH cinematic loader */}
      <div className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
        <svg
          className="animate-spin-slow absolute inset-0 h-full w-full"
          viewBox="0 0 240 240"
          fill="none"
        >
          <circle
            cx="120"
            cy="120"
            r="112"
            stroke="rgba(212,175,106,0.22)"
            strokeWidth="1"
            strokeDasharray="48 16 14 10"
          />
          <circle
            cx="120"
            cy="120"
            r="96"
            stroke="rgba(212,175,106,0.45)"
            strokeWidth="1"
            strokeDasharray="70 30"
          />
        </svg>

        <svg
          className="animate-spin-reverse-slow absolute inset-5 h-[calc(100%-2.5rem)] w-[calc(100%-2.5rem)]"
          viewBox="0 0 200 200"
          fill="none"
        >
          <circle
            cx="100"
            cy="100"
            r="84"
            stroke="rgba(40,156,148,0.38)"
            strokeWidth="1"
            strokeDasharray="34 22"
          />
          <circle
            cx="100"
            cy="100"
            r="68"
            stroke="rgba(244,225,184,0.32)"
            strokeWidth="1"
            strokeDasharray="18 14"
          />
        </svg>

        {/* Center Logo */}
        <div className="relative z-10 flex h-32 w-32 items-center justify-center rounded-full bg-obsidian-950/90 p-2 shadow-[0_0_50px_rgba(212,175,106,0.2)]">
          <img
            src={assetPath("/images/river-fish-logo.png")}
            alt={siteConfig.brandNameAr}
            className="h-full w-full object-contain mix-blend-screen"
          />
        </div>
      </div>

      {/* Brand title & percentage */}
      <div className="relative z-10 mt-8 flex flex-col items-center gap-2 text-center">
        <span className="text-xs tracking-[0.42em] text-gold-300/90">
          {siteConfig.brandNameEn}
        </span>
        <div className="flex items-center gap-3 text-sm text-gold-200/70">
          <span>نغوص في عالم المياه العذبة</span>
          <span className="text-gold-500/60">|</span>
          <span className="font-mono text-gold-300">
            {String(progress).padStart(2, "0")}%
          </span>
        </div>
      </div>
    </div>
  );
}
