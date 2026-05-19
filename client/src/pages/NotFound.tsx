/**
 * 404 Not Found - Porsche Luxury Theme
 */
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center"
      style={{ background: '#0A0A0A', color: '#F5F5F5' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className="text-center"
      >
        <div 
          className="text-8xl font-black mb-4"
          style={{ 
            fontFamily: "'Inter Tight', sans-serif",
            color: 'rgba(200,169,107,0.15)',
            letterSpacing: '-0.05em'
          }}
        >
          404
        </div>
        <div className="divider-gold w-24 mx-auto mb-8" />
        <h1 
          className="text-2xl font-bold mb-4 tracking-[0.1em] uppercase"
          style={{ fontFamily: "'Inter Tight', sans-serif", color: '#F5F5F5' }}
        >
          Page Not Found
        </h1>
        <p 
          className="mb-8 text-sm"
          style={{ color: 'rgba(245,245,245,0.4)', fontFamily: "'Inter', sans-serif" }}
        >
          This road leads nowhere. Let us take you back.
        </p>
        <a
          href="/"
          className="btn-luxury btn-gold inline-flex"
        >
          Return to Home
        </a>
      </motion.div>
    </div>
  );
}
