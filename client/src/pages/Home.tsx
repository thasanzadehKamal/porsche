/**
 * Home Page - Porsche Luxury Automotive
 * Design Philosophy: Cinematic Luxury × High-Performance Automotive
 * 
 * Sections:
 * 1. Loading Screen (luxury animation)
 * 2. Navbar (transparent → solid on scroll)
 * 3. Hero (fullscreen cinematic, parallax)
 * 4. Marquee Banner (gold ticker)
 * 5. Models (5 Porsche models, hover cards)
 * 6. Performance (split layout, animated counters)
 * 7. Quote (cinematic brand statement)
 * 8. Configurator (interactive color/wheel/interior)
 * 9. Gallery (masonry, lightbox)
 * 10. Heritage (timeline, B&W visuals)
 * 11. Footer (newsletter, social, links)
 */
import { useState, useEffect } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MarqueeBanner from "@/components/MarqueeBanner";
import ModelsSection from "@/components/ModelsSection";
import PerformanceSection from "@/components/PerformanceSection";
import QuoteSection from "@/components/QuoteSection";
import ConfiguratorSection from "@/components/ConfiguratorSection";
import GallerySection from "@/components/GallerySection";
import HeritageSection from "@/components/HeritageSection";
import Footer from "@/components/Footer";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div 
      className="min-h-screen"
      style={{ background: '#0A0A0A', color: '#F5F5F5' }}
    >
      {/* Loading Screen */}
      {loading && <LoadingScreen />}

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main>
        {/* 1. Fullscreen Hero */}
        <HeroSection />

        {/* 2. Gold Marquee Ticker */}
        <MarqueeBanner />

        {/* 3. Featured Models */}
        <ModelsSection />

        {/* 4. Performance Experience */}
        <PerformanceSection />

        {/* 5. Brand Quote */}
        <QuoteSection />

        {/* 6. Configurator Preview */}
        <ConfiguratorSection />

        {/* 7. Luxury Gallery */}
        <GallerySection />

        {/* 8. Heritage Section */}
        <HeritageSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
