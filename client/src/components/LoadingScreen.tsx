/**
 * LoadingScreen - Porsche Luxury Loading Animation
 * Design: Cinematic Luxury × High-Performance Automotive
 * Features: Logo reveal, progress bar, fade out transition
 */
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsVisible(false), 400);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 80);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: '#0A0A0A' }}
        >
          {/* Porsche Crest SVG */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="mb-12"
          >
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="40" cy="40" r="38" stroke="#C8A96B" strokeWidth="1.5" fill="none"/>
              <circle cx="40" cy="40" r="30" stroke="rgba(200,169,107,0.3)" strokeWidth="0.5" fill="none"/>
              {/* Stylized P */}
              <text x="40" y="52" textAnchor="middle" fill="#C8A96B" fontSize="32" fontFamily="Inter Tight, sans-serif" fontWeight="900" letterSpacing="-1">P</text>
            </svg>
          </motion.div>

          {/* Brand Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="mb-2"
          >
            <span 
              className="text-2xl tracking-[0.4em] uppercase"
              style={{ 
                fontFamily: "'Inter Tight', sans-serif", 
                fontWeight: 800,
                color: '#F5F5F5',
                letterSpacing: '0.4em'
              }}
            >
              PORSCHE
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-16"
          >
            <span 
              className="text-xs tracking-[0.3em] uppercase"
              style={{ 
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                color: '#C8A96B',
                letterSpacing: '0.3em'
              }}
            >
              Driven by Dreams
            </span>
          </motion.div>

          {/* Progress Bar */}
          <div className="w-48 h-px" style={{ background: 'rgba(255,255,255,0.1)' }}>
            <motion.div
              className="h-full"
              style={{ 
                background: 'linear-gradient(90deg, #C8A96B, #E8C98B)',
                width: `${Math.min(progress, 100)}%`,
                transition: 'width 0.1s ease'
              }}
            />
          </div>

          {/* Progress Number */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-4 text-xs"
            style={{ 
              color: 'rgba(200, 169, 107, 0.6)',
              fontFamily: "'Inter', sans-serif",
              letterSpacing: '0.1em'
            }}
          >
            {Math.min(Math.round(progress), 100)}%
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
