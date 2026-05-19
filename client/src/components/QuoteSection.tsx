/**
 * QuoteSection - Porsche Brand Quote
 * Design: Full-width cinematic quote with background image
 * Features: Parallax background, large typography, gold accent
 */
import { motion } from "framer-motion";

export default function QuoteSection() {
  return (
    <section 
      className="relative overflow-hidden py-28 md:py-40"
      style={{ background: '#0D0D0D' }}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663671154805/SFq4Gge6GCtSFYAbh97xGF/porsche-taycan-electric-egLjME3p3v6cKnm684WZG7.webp"
          alt="Porsche Taycan"
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.15) saturate(0.3)' }}
        />
      </div>

      {/* Overlay */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.7) 100%)'
        }}
      />

      {/* Gold accent lines */}
      <div className="absolute top-0 left-0 right-0 divider-gold" />
      <div className="absolute bottom-0 left-0 right-0 divider-gold" />

      <div className="relative container">
        <div className="max-w-4xl mx-auto text-center">
          {/* Large quote mark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <span 
              className="text-8xl leading-none"
              style={{ 
                color: 'rgba(200,169,107,0.2)',
                fontFamily: "'Inter Tight', sans-serif",
                fontWeight: 900,
                lineHeight: 0.8
              }}
            >
              "
            </span>
          </motion.div>

          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            <p 
              className="mb-8"
              style={{ 
                fontFamily: "'Inter Tight', sans-serif",
                fontWeight: 300,
                fontSize: 'clamp(1.4rem, 3vw, 2.2rem)',
                color: '#F5F5F5',
                lineHeight: 1.5,
                letterSpacing: '0.01em',
                fontStyle: 'italic'
              }}
            >
              There is no substitute. Every Porsche is built with one purpose — 
              to deliver an experience that transcends transportation and becomes 
              something deeply, profoundly human.
            </p>

            <div className="flex items-center justify-center gap-4">
              <div className="h-px w-12" style={{ background: '#C8A96B' }} />
              <cite 
                className="not-italic"
                style={{ 
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: '0.8rem',
                  color: '#C8A96B',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase'
                }}
              >
                Porsche AG, Zuffenhausen
              </cite>
              <div className="h-px w-12" style={{ background: '#C8A96B' }} />
            </div>
          </motion.blockquote>
        </div>
      </div>
    </section>
  );
}
