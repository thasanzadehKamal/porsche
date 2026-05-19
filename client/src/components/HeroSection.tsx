/**
 * HeroSection - Porsche Luxury Cinematic Hero
 * Design: Full-screen cinematic background, dramatic typography, premium CTAs
 * Features: Parallax effect, animated text reveal, scroll indicator
 */
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const HERO_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663671154805/SFq4Gge6GCtSFYAbh97xGF/hero-porsche-911-hdvkmwRdhw7pv88EggACPS.webp";

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const parallaxOffset = scrollY * 0.4;

  return (
    <section 
      ref={heroRef}
      id="hero"
      className="relative w-full overflow-hidden"
      style={{ height: '100svh', minHeight: '600px' }}
    >
      {/* Background Image with Parallax */}
      <div 
        className="absolute inset-0"
        style={{ transform: `translateY(${parallaxOffset}px) scale(1.15)` }}
      >
        <img
          src={HERO_IMAGE}
          alt="Porsche 911 GT3 RS"
          className="w-full h-full object-cover"
          style={{ objectPosition: 'center 40%' }}
        />
      </div>

      {/* Multi-layer Dark Overlay */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(to right, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.4) 60%, rgba(10,10,10,0.2) 100%),
            linear-gradient(to top, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.2) 50%, rgba(10,10,10,0.1) 100%)
          `
        }}
      />

      {/* Gold accent line - top */}
      <div 
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(200,169,107,0.6), transparent)' }}
      />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end pb-20 md:pb-28">
        <div className="container">
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="h-px w-8" style={{ background: '#C8A96B' }} />
              <span 
                className="label-luxury"
                style={{ color: '#C8A96B' }}
              >
                The New 911 GT3 RS
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7, ease: [0.23, 1, 0.32, 1] }}
              className="heading-hero mb-6"
              style={{
                fontSize: 'clamp(3rem, 8vw, 7rem)',
                color: '#F5F5F5',
                lineHeight: 0.9,
              }}
            >
              DRIVEN
              <br />
              <span className="text-gold-gradient">BY DREAMS</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9, ease: [0.23, 1, 0.32, 1] }}
              className="mb-10 max-w-lg"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 300,
                fontSize: '1rem',
                color: 'rgba(245, 245, 245, 0.7)',
                lineHeight: 1.7,
                letterSpacing: '0.02em'
              }}
            >
              Where precision engineering meets pure emotion. 
              Experience the legacy of 75 years of motorsport heritage 
              in every curve, every acceleration.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-wrap gap-4"
            >
              <button
                className="btn-luxury btn-gold"
                onClick={() => document.querySelector('#models')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore Models
                <span className="ml-1">→</span>
              </button>
              <button
                className="btn-luxury btn-outline-gold"
                onClick={() => document.querySelector('#configurator')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Configure Yours
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Performance Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.3, ease: [0.23, 1, 0.32, 1] }}
        className="absolute bottom-0 left-0 right-0"
        style={{
          background: 'rgba(10, 10, 10, 0.8)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(200, 169, 107, 0.15)',
        }}
      >
        <div className="container">
          <div className="grid grid-cols-3 divide-x py-4 md:py-5"
            style={{ borderColor: 'rgba(255,255,255,0.08)' }}
          >
            {[
              { label: "0-100 km/h", value: "3.2s" },
              { label: "Max Power", value: "525 PS" },
              { label: "Top Speed", value: "296 km/h" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center py-1 px-4">
                <span 
                  className="text-lg md:text-2xl font-bold"
                  style={{ 
                    fontFamily: "'Inter Tight', sans-serif",
                    color: '#C8A96B',
                    letterSpacing: '-0.02em'
                  }}
                >
                  {stat.value}
                </span>
                <span 
                  className="text-xs mt-0.5"
                  style={{ 
                    color: 'rgba(245, 245, 245, 0.45)',
                    letterSpacing: '0.1em',
                    fontFamily: "'Inter', sans-serif"
                  }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={() => document.querySelector('#models')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute right-8 bottom-24 md:bottom-28 flex flex-col items-center gap-2 group"
        style={{ color: 'rgba(245, 245, 245, 0.4)' }}
      >
        <span 
          className="text-xs tracking-[0.15em] uppercase"
          style={{ 
            fontFamily: "'Inter', sans-serif",
            writingMode: 'vertical-rl',
            fontSize: '0.6rem',
            letterSpacing: '0.2em',
            color: 'rgba(200, 169, 107, 0.5)'
          }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={16} style={{ color: '#C8A96B' }} />
        </motion.div>
      </motion.button>
    </section>
  );
}
