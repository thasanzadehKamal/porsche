/**
 * PerformanceSection - Porsche Performance Experience
 * Design: Split layout, animated counters, dark luxury atmosphere
 * Features: Scroll-triggered counter animations, metallic stats display
 */
import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";

function AnimatedCounter({ 
  target, 
  suffix = "", 
  prefix = "",
  duration = 2000,
  start 
}: { 
  target: number; 
  suffix?: string; 
  prefix?: string;
  duration?: number;
  start: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    
    const startTime = Date.now();

    const update = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      
      setCount(current);
      if (progress < 1) requestAnimationFrame(update);
    };

    requestAnimationFrame(update);
  }, [target, duration, start]);

  return (
    <span>
      {prefix}{count}{suffix}
    </span>
  );
}

const performanceStats = [
  {
    value: 525,
    suffix: " PS",
    label: "Maximum Power",
    description: "The 911 GT3 RS delivers 525 PS from its naturally aspirated flat-six engine.",
    detail: "4.0L Flat-Six Engine"
  },
  {
    value: 3,
    suffix: ".2s",
    label: "0 to 100 km/h",
    description: "Explosive acceleration from standstill to 100 km/h in just 3.2 seconds.",
    detail: "PDK Transmission"
  },
  {
    value: 296,
    suffix: " km/h",
    label: "Top Speed",
    description: "Electronically limited top speed of 296 km/h — pure, unbridled performance.",
    detail: "Aerodynamic Package"
  },
  {
    value: 860,
    suffix: " kg",
    label: "Downforce at Top Speed",
    description: "860 kg of downforce at maximum speed — more than the car's own weight.",
    detail: "Active Aerodynamics"
  },
];

export default function PerformanceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section 
      id="performance" 
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: '#0D0D0D' }}
    >
      {/* Top gold divider */}
      <div className="divider-gold" />

      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        {/* Left: Visual Side */}
        <div className="relative overflow-hidden" style={{ minHeight: '50vh' }}>
          <motion.div
            initial={{ scale: 1.1 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
            className="absolute inset-0"
          >
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663671154805/SFq4Gge6GCtSFYAbh97xGF/hero-porsche-911-hdvkmwRdhw7pv88EggACPS.webp"
              alt="Porsche Performance"
              className="w-full h-full object-cover"
              style={{ objectPosition: 'center 30%' }}
            />
          </motion.div>
          
          {/* Overlay */}
          <div 
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to right, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.7) 100%)'
            }}
          />

          {/* Floating stat card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="absolute bottom-12 left-8 right-8 glass-card p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-2 h-2 rounded-full" style={{ background: '#C8A96B' }} />
              <span className="label-luxury" style={{ color: '#C8A96B' }}>
                911 GT3 RS
              </span>
            </div>
            <p 
              className="text-sm leading-relaxed"
              style={{ 
                color: 'rgba(245, 245, 245, 0.7)',
                fontFamily: "'Inter', sans-serif",
                fontWeight: 300
              }}
            >
              Born on the Nürburgring. Perfected on every road. 
              The GT3 RS represents the pinnacle of naturally aspirated performance.
            </p>
          </motion.div>
        </div>

        {/* Right: Stats Side */}
        <div 
          className="flex flex-col justify-center py-20 px-8 lg:px-16"
          style={{ background: '#0A0A0A' }}
        >
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="mb-16"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8" style={{ background: '#C8A96B' }} />
              <span className="label-luxury" style={{ color: '#C8A96B' }}>
                Performance Data
              </span>
            </div>
            <h2 
              className="heading-section"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                color: '#F5F5F5',
                lineHeight: 1.05
              }}
            >
              PURE
              <br />
              <span className="text-gold-gradient">PERFORMANCE</span>
            </h2>
          </motion.div>

          {/* Stats */}
          <div className="space-y-10">
            {performanceStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
                className="group"
              >
                <div className="flex items-end justify-between mb-2">
                  <div>
                    <div 
                      className="text-4xl md:text-5xl font-black mb-1"
                      style={{ 
                        fontFamily: "'Inter Tight', sans-serif",
                        color: '#C8A96B',
                        letterSpacing: '-0.03em',
                        lineHeight: 1
                      }}
                    >
                      <AnimatedCounter 
                        target={stat.value} 
                        suffix={stat.suffix}
                        start={isInView}
                        duration={1500 + i * 200}
                      />
                    </div>
                    <div 
                      className="text-xs tracking-[0.15em] uppercase"
                      style={{ 
                        color: 'rgba(245, 245, 245, 0.5)',
                        fontFamily: "'Inter', sans-serif"
                      }}
                    >
                      {stat.label}
                    </div>
                  </div>
                  <span 
                    className="text-xs px-2 py-1"
                    style={{ 
                      color: 'rgba(200, 169, 107, 0.6)',
                      border: '1px solid rgba(200, 169, 107, 0.2)',
                      fontFamily: "'Inter', sans-serif",
                      letterSpacing: '0.05em'
                    }}
                  >
                    {stat.detail}
                  </span>
                </div>
                
                {/* Progress bar */}
                <div 
                  className="h-px w-full mb-2"
                  style={{ background: 'rgba(255,255,255,0.06)' }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.min((stat.value / 1000) * 100, 90)}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: i * 0.15, ease: [0.23, 1, 0.32, 1] }}
                    className="h-full"
                    style={{ background: 'linear-gradient(90deg, #C8A96B, rgba(200,169,107,0.3))' }}
                  />
                </div>

                <p 
                  className="text-xs leading-relaxed"
                  style={{ 
                    color: 'rgba(245, 245, 245, 0.35)',
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 300
                  }}
                >
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12"
          >
            <button
              className="btn-luxury btn-gold"
              onClick={() => document.querySelector('#configurator')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Experience the 911 GT3 RS
              <span>→</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom gold divider */}
      <div className="divider-gold" />
    </section>
  );
}
