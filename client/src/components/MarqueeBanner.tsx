/**
 * MarqueeBanner - Porsche Luxury Scrolling Ticker
 * Design: Continuous scrolling text banner with gold accents
 */
import { useEffect, useRef } from "react";

const items = [
  "911 GT3 RS",
  "TAYCAN TURBO GT",
  "CAYENNE TURBO E-HYBRID",
  "PANAMERA GTS",
  "MACAN ELECTRIC",
  "75 YEARS OF PORSCHE",
  "DRIVEN BY DREAMS",
  "GERMAN ENGINEERING",
  "ZUFFENHAUSEN",
  "NÜRBURGRING",
];

export default function MarqueeBanner() {
  const tripled = [...items, ...items, ...items];

  return (
    <div 
      className="overflow-hidden py-4"
      style={{ 
        background: '#C8A96B',
      }}
    >
      <div
        className="flex whitespace-nowrap"
        style={{ 
          width: "max-content",
          animation: "marquee 30s linear infinite"
        }}
      >
        {tripled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center"
          >
            <span 
              className="text-xs tracking-[0.3em] uppercase px-6"
              style={{ 
                fontFamily: "'Inter Tight', sans-serif",
                fontWeight: 700,
                color: '#0A0A0A'
              }}
            >
              {item}
            </span>
            <span 
              className="text-xs"
              style={{ color: 'rgba(10,10,10,0.4)' }}
            >
              ◆
            </span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
      `}</style>
    </div>
  );
}
