/**
 * GallerySection - Porsche Luxury Gallery
 * Design: Masonry grid layout, cinematic automotive photography
 * Features: Hover zoom, lightbox preview, smooth animations
 */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

const galleryImages = [
  {
    id: 1,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663671154805/SFq4Gge6GCtSFYAbh97xGF/hero-porsche-911-hdvkmwRdhw7pv88EggACPS.webp",
    alt: "Porsche 911 GT3 RS Studio",
    caption: "911 GT3 RS — Studio",
    size: "large",
  },
  {
    id: 2,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663671154805/SFq4Gge6GCtSFYAbh97xGF/porsche-taycan-electric-egLjME3p3v6cKnm684WZG7.webp",
    alt: "Porsche Taycan Electric",
    caption: "Taycan — Electric Power",
    size: "medium",
  },
  {
    id: 3,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663671154805/SFq4Gge6GCtSFYAbh97xGF/porsche-interior-luxury-VEWLTxjekVMf5BQ9FoQpuw.webp",
    alt: "Porsche Interior",
    caption: "911 GTS — Cockpit",
    size: "medium",
  },
  {
    id: 4,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663671154805/SFq4Gge6GCtSFYAbh97xGF/porsche-cayenne-suv-Pfjv2cRV5LJwZ4Fv9jSik5.webp",
    alt: "Porsche Cayenne Mountain",
    caption: "Cayenne — Mountain Drive",
    size: "large",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80",
    alt: "Porsche on track",
    caption: "911 — Track Day",
    size: "small",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80",
    alt: "Porsche detail",
    caption: "Design Details",
    size: "small",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=800&q=80",
    alt: "Porsche at night",
    caption: "Night Drive",
    size: "medium",
  },
  {
    id: 8,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663671154805/SFq4Gge6GCtSFYAbh97xGF/porsche-heritage-bw-9TcBE43Jur3RS6RAmZEW5b.webp",
    alt: "Porsche Heritage",
    caption: "Heritage — 1960s",
    size: "medium",
  },
];

function GalleryItem({ image, index, onClick }: { 
  image: typeof galleryImages[0]; 
  index: number;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  const aspectRatios = {
    large: '4/3',
    medium: '3/2',
    small: '1/1',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.23, 1, 0.32, 1] }}
      className="relative overflow-hidden cursor-pointer group"
      style={{ aspectRatio: aspectRatios[image.size as keyof typeof aspectRatios] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
    >
      <img
        src={image.src}
        alt={image.alt}
        className="w-full h-full object-cover transition-transform duration-700"
        style={{ transform: hovered ? 'scale(1.08)' : 'scale(1)' }}
      />
      
      {/* Hover Overlay */}
      <div 
        className="absolute inset-0 transition-opacity duration-400 flex items-end p-4"
        style={{ 
          background: 'linear-gradient(to top, rgba(10,10,10,0.8) 0%, rgba(10,10,10,0.2) 50%, transparent 100%)',
          opacity: hovered ? 1 : 0.3
        }}
      >
        <div className="flex items-center justify-between w-full">
          <span 
            className="text-xs tracking-[0.1em] uppercase"
            style={{ 
              color: 'rgba(245,245,245,0.8)',
              fontFamily: "'Inter', sans-serif",
              transform: hovered ? 'translateY(0)' : 'translateY(10px)',
              transition: 'transform 0.3s ease',
              opacity: hovered ? 1 : 0
            }}
          >
            {image.caption}
          </span>
          <div 
            style={{ 
              color: '#C8A96B',
              transform: hovered ? 'scale(1)' : 'scale(0.8)',
              transition: 'transform 0.3s ease',
              opacity: hovered ? 1 : 0
            }}
          >
            <ZoomIn size={16} />
          </div>
        </div>
      </div>

      {/* Gold border on hover */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-400"
        style={{ 
          border: '1px solid rgba(200,169,107,0.5)',
          opacity: hovered ? 1 : 0
        }}
      />
    </motion.div>
  );
}

export default function GallerySection() {
  const [lightboxImage, setLightboxImage] = useState<typeof galleryImages[0] | null>(null);

  return (
    <section id="gallery" className="py-24 md:py-32" style={{ background: '#0A0A0A' }}>
      <div className="divider-gold mb-0" />
      
      <div className="container pt-20">
        {/* Section Header */}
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
              Visual Stories
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 
              className="heading-section"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                color: '#F5F5F5',
                lineHeight: 1.05
              }}
            >
              THE ART OF
              <br />
              <span className="text-gold-gradient">ENGINEERING</span>
            </h2>
            <p 
              className="max-w-xs"
              style={{ 
                color: 'rgba(245, 245, 245, 0.45)',
                fontFamily: "'Inter', sans-serif",
                fontWeight: 300,
                fontSize: '0.9rem',
                lineHeight: 1.7
              }}
            >
              Every angle tells a story. 
              Every detail is intentional. 
              This is Porsche.
            </p>
          </div>
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {galleryImages.map((image, index) => (
            <div key={image.id} className="break-inside-avoid mb-4">
              <GalleryItem 
                image={image} 
                index={index}
                onClick={() => setLightboxImage(image)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
            style={{ background: 'rgba(0,0,0,0.95)' }}
            onClick={() => setLightboxImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                className="w-full h-auto max-h-[80vh] object-contain"
              />
              <div 
                className="absolute bottom-0 left-0 right-0 p-4"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}
              >
                <p 
                  className="text-sm tracking-[0.1em] uppercase"
                  style={{ color: '#C8A96B', fontFamily: "'Inter', sans-serif" }}
                >
                  {lightboxImage.caption}
                </p>
              </div>
              <button
                className="absolute top-4 right-4 p-2 transition-colors duration-200"
                style={{ 
                  color: '#F5F5F5',
                  background: 'rgba(10,10,10,0.8)',
                  border: '1px solid rgba(255,255,255,0.1)'
                }}
                onClick={() => setLightboxImage(null)}
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
