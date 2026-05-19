/**
 * Navbar - Porsche Luxury Navigation
 * Design: Cinematic Luxury × High-Performance Automotive
 * Features: Transparent on hero, solid on scroll, mobile menu, gold accents
 */
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { label: "Models", href: "#models", hasDropdown: true },
  { label: "Performance", href: "#performance" },
  { label: "Configure", href: "#configurator" },
  { label: "Gallery", href: "#gallery" },
  { label: "Heritage", href: "#heritage" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    setActiveLink(href);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled 
            ? 'rgba(10, 10, 10, 0.95)' 
            : 'linear-gradient(to bottom, rgba(0,0,0,0.7), transparent)',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(200, 169, 107, 0.1)' : 'none',
        }}
      >
        <div className="container">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-3 group"
            >
              <div className="relative">
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                  <circle cx="18" cy="18" r="17" stroke="#C8A96B" strokeWidth="1" fill="none"/>
                  <text x="18" y="24" textAnchor="middle" fill="#C8A96B" fontSize="16" fontFamily="Inter Tight, sans-serif" fontWeight="900">P</text>
                </svg>
              </div>
              <span 
                className="text-lg tracking-[0.25em] uppercase transition-colors duration-300 group-hover:text-[#C8A96B]"
                style={{ 
                  fontFamily: "'Inter Tight', sans-serif",
                  fontWeight: 800,
                  color: '#F5F5F5',
                  letterSpacing: '0.25em'
                }}
              >
                PORSCHE
              </span>
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="flex items-center gap-1 group relative py-2"
                >
                  <span 
                    className="text-xs tracking-[0.15em] uppercase transition-colors duration-300"
                    style={{ 
                      fontFamily: "'Inter Tight', sans-serif",
                      fontWeight: 600,
                      color: activeLink === link.href ? '#C8A96B' : 'rgba(245, 245, 245, 0.75)',
                    }}
                  >
                    {link.label}
                  </span>
                  {link.hasDropdown && (
                    <ChevronDown size={12} style={{ color: 'rgba(245, 245, 245, 0.5)' }} />
                  )}
                  {/* Hover underline */}
                  <span 
                    className="absolute bottom-0 left-0 h-px transition-all duration-300 group-hover:w-full w-0"
                    style={{ background: 'linear-gradient(90deg, #C8A96B, transparent)' }}
                  />
                </button>
              ))}
            </div>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-4">
              <button
                className="hidden md:flex btn-luxury btn-outline-gold text-xs"
                onClick={() => handleNavClick('#configurator')}
              >
                Configure
              </button>
              
              <button
                className="md:hidden p-2 transition-colors duration-200"
                onClick={() => setMobileOpen(!mobileOpen)}
                style={{ color: '#F5F5F5' }}
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="fixed top-16 left-0 right-0 z-40 md:hidden"
            style={{
              background: 'rgba(10, 10, 10, 0.98)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(200, 169, 107, 0.15)',
            }}
          >
            <div className="container py-6 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, ease: [0.23, 1, 0.32, 1] }}
                  onClick={() => handleNavClick(link.href)}
                  className="flex items-center justify-between py-4 border-b"
                  style={{ borderColor: 'rgba(255,255,255,0.06)' }}
                >
                  <span 
                    className="text-sm tracking-[0.15em] uppercase"
                    style={{ 
                      fontFamily: "'Inter Tight', sans-serif",
                      fontWeight: 600,
                      color: '#F5F5F5'
                    }}
                  >
                    {link.label}
                  </span>
                  <span style={{ color: '#C8A96B', fontSize: '0.75rem' }}>→</span>
                </motion.button>
              ))}
              <button
                className="mt-4 btn-luxury btn-gold w-full justify-center"
                onClick={() => handleNavClick('#configurator')}
              >
                Configure Your Porsche
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
