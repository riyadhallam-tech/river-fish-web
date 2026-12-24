"use client";

import { useCallback, useState } from "react";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BioCycleSection from "@/components/BioCycleSection";
import BioTankCalculatorSection from "@/components/BioTankCalculatorSection";
import WorldShowcaseSection from "@/components/WorldShowcaseSection";
import PortalDivider from "@/components/PortalDivider";
import CatalogSection from "@/components/CatalogSection";
import InstagramShowcaseSection from "@/components/InstagramShowcaseSection";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import { CategoryId } from "@/data/catalog";

export default function HomePage() {
  const [loaded, setLoaded] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>("all");

  const handleCompletePreloader = useCallback(() => {
    setLoaded(true);
  }, []);

  const handleExploreWorld = useCallback((cat: CategoryId) => {
    setSelectedCategory(cat);
    const el = document.getElementById("catalog");
    el?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <main className="relative min-h-screen w-full bg-[#06100E]">
      {!loaded && <Preloader onComplete={handleCompletePreloader} />}

      <Navbar />

      {/* 1. Front-Facing 3D Rimless Planted Biological Aquarium Hero */}
      <HeroSection onSelectCategory={setSelectedCategory} />

      {/* 2. Interactive Biological Ecosystem Cycle & Bio vs Traditional Comparison */}
      <BioCycleSection />

      {/* 2.5. Smart Biological Tank Calculator (inspired by GitHub AquariumStockCalc) */}
      <BioTankCalculatorSection />

      {/* 3. Bespoke Rimless Planted Aquascapes Showcase */}
      <WorldShowcaseSection
        id="world-tanks"
        worldIndex="القسم 01 / 02"
        titleAr="تجهيز الأحواض البيولوجية المزروعة"
        titleEn="BESPOKE BIO AQUASCAPES"
        caption="كل حوض يُبنى حسب مقاسات مساحتك ليكون قطعة طبيعية حية ومتوازنة."
        description="نصمم وننفّذ أحواض ريملس فائقة النقاء للمجالس والصالات والمكاتب، مجهزة بتربة بيولوجية نشطة، أخشاب طبيعية، صخور دراجون ستون، وفلترة صامتة مع تشغيل دورة المياه."
        image="/images/aquascape-tank.jpg"
        secondaryImage="/images/custom-build.jpg"
        accentHex="#2E9E6E"
        targetCategory="tanks"
        onExplore={handleExploreWorld}
      />

      {/* 4. Live Aquatic Plants & Natural Hardscape Showcase */}
      <WorldShowcaseSection
        id="world-plants"
        worldIndex="القسم 02 / 02"
        titleAr="النباتات المائية الحية والديكور الطبيعي"
        titleEn="LIVE PLANTS & HARDSCAPE"
        caption="نباتات طبيعية تنمو بدون تعقيد وتمنح حوضك أكسجيناً نقياً ومنظراً ساحراً."
        description="نوفر نباتات مائية صحية وخالية من القواقع (أنوبياس، بوسيفالاندرا، فاليسنيريا) مثبّتة على أخشاب نهرية معالجة وصخور متعادلة تناسب المبتدئين والمحترفين بدون الحاجة لـ CO2."
        image="/images/plants-decor.jpg"
        accentHex="#C8A25A"
        targetCategory="plants"
        onExplore={handleExploreWorld}
      />

      {/* 5. Cinematic Portal Transition */}
      <PortalDivider />

      {/* 6. Interactive Catalog + Direct WhatsApp Ordering */}
      <CatalogSection
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* 7. Instagram Real Works & Reels Showcase */}
      <InstagramShowcaseSection />

      <Footer />
      <FloatingActions />
    </main>
  );
}
