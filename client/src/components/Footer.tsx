/**
 * Footer - Porsche Luxury Footer
 * Design: Minimal premium dark footer with social links and navigation
 * Features: Newsletter signup, social icons, legal links
 */
import { motion } from "framer-motion";
import { Instagram, Twitter, Youtube, Facebook, Linkedin, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

const footerLinks = {
  "Models": ["911", "Taycan", "Cayenne", "Panamera", "Macan"],
  "Experience": ["Test Drive", "Configurator", "Porsche Exclusive", "Porsche Classic"],
  "Company": ["About Porsche", "Newsroom", "Careers", "Sustainability"],
  "Support": ["Dealers", "Service", "Roadside Assistance", "Contact"],
};

const socialLinks = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Twitter, label: "Twitter/X", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Thank you for subscribing!", {
        description: "You'll receive exclusive Porsche updates."
      });
      setEmail("");
    }
  };

  return (
    <footer style={{ background: '#060606', borderTop: '1px solid rgba(200,169,107,0.1)' }}>
      {/* Newsletter Bar */}
      <div 
        className="py-12"
        style={{ 
          background: 'rgba(200,169,107,0.04)',
          borderBottom: '1px solid rgba(200,169,107,0.1)'
        }}
      >
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 
                className="text-xl font-bold mb-1"
                style={{ 
                  fontFamily: "'Inter Tight', sans-serif",
                  color: '#F5F5F5',
                  letterSpacing: '0.02em'
                }}
              >
                Stay in the Fast Lane
              </h3>
              <p 
                className="text-sm"
                style={{ 
                  color: 'rgba(245,245,245,0.4)',
                  fontFamily: "'Inter', sans-serif"
                }}
              >
                Exclusive news, launches, and events from Porsche.
              </p>
            </div>
            <form 
              onSubmit={handleNewsletterSubmit}
              className="flex w-full md:w-auto gap-0"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 md:w-72 px-4 py-3 text-sm outline-none"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(200,169,107,0.2)',
                  borderRight: 'none',
                  color: '#F5F5F5',
                  fontFamily: "'Inter', sans-serif",
                }}
              />
              <button
                type="submit"
                className="px-6 py-3 flex items-center gap-2 transition-all duration-300"
                style={{
                  background: '#C8A96B',
                  color: '#0A0A0A',
                  fontFamily: "'Inter Tight', sans-serif",
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase'
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = '#E8C98B';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = '#C8A96B';
                }}
              >
                Subscribe
                <ArrowRight size={14} />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="15" stroke="#C8A96B" strokeWidth="1" fill="none"/>
                <text x="16" y="21" textAnchor="middle" fill="#C8A96B" fontSize="14" fontFamily="Inter Tight, sans-serif" fontWeight="900">P</text>
              </svg>
              <span 
                className="text-base tracking-[0.2em] uppercase"
                style={{ 
                  fontFamily: "'Inter Tight', sans-serif",
                  fontWeight: 800,
                  color: '#F5F5F5'
                }}
              >
                PORSCHE
              </span>
            </div>
            <p 
              className="text-sm leading-relaxed mb-6"
              style={{ 
                color: 'rgba(245,245,245,0.35)',
                fontFamily: "'Inter', sans-serif",
                fontWeight: 300,
                maxWidth: '200px'
              }}
            >
              Driven by dreams since 1948. 
              German engineering at its finest.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                  className="w-9 h-9 flex items-center justify-center transition-all duration-300"
                  style={{ 
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: 'rgba(245,245,245,0.4)'
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(200,169,107,0.4)';
                    (e.currentTarget as HTMLAnchorElement).style.color = '#C8A96B';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.08)';
                    (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(245,245,245,0.4)';
                  }}
                  aria-label={social.label}
                  onClick={(e) => { e.preventDefault(); toast.info(`${social.label} — Coming Soon`); }}
                >
                  <social.icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 
                className="text-xs tracking-[0.2em] uppercase mb-5"
                style={{ 
                  fontFamily: "'Inter Tight', sans-serif",
                  fontWeight: 700,
                  color: '#C8A96B'
                }}
              >
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      className="text-sm transition-colors duration-200 text-left"
                      style={{ 
                        color: 'rgba(245,245,245,0.4)',
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 300
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.color = '#C8A96B';
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.color = 'rgba(245,245,245,0.4)';
                      }}
                      onClick={() => toast.info(`${link} — Coming Soon`)}
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div 
        className="py-6"
        style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
      >
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
          <p 
            className="text-xs"
            style={{ 
              color: 'rgba(245,245,245,0.2)',
              fontFamily: "'Inter', sans-serif"
            }}
          >
            © 2024 Porsche AG. All rights reserved. Porsche, the Porsche crest, 911, Taycan, Cayenne, Panamera, Macan are registered trademarks of Dr. Ing. h.c. F. Porsche AG.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Legal Notice", "Cookies"].map((item) => (
              <button
                key={item}
                className="text-xs transition-colors duration-200"
                style={{ color: 'rgba(245,245,245,0.2)', fontFamily: "'Inter', sans-serif" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = '#C8A96B'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = 'rgba(245,245,245,0.2)'; }}
                onClick={() => toast.info(`${item} — Coming Soon`)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
