/**
 * ModelsSection - Porsche Featured Models
 * Design: Dark luxury cards with metallic gradient borders, hover animations
 * Models: 911, Taycan, Cayenne, Panamera, Macan
 */
import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";

const models = [
  {
    id: "911",
    name: "911",
    tagline: "The Original Sports Car",
    description: "Timeless. Iconic. Uncompromising. The 911 defines what a sports car should be — and has done so for over 60 years.",
    specs: { power: "450 PS", acceleration: "3.7s", topSpeed: "308 km/h" },
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663671154805/SFq4Gge6GCtSFYAbh97xGF/hero-porsche-911-hdvkmwRdhw7pv88EggACPS.webp",
    accent: "#C8A96B",
    badge: "ICONIC",
  },
  {
    id: "taycan",
    name: "Taycan",
    tagline: "The Electric Soul",
    description: "Pure performance. Zero emissions. The Taycan redefines what an electric sports car can be — with the soul of a Porsche.",
    specs: { power: "560 PS", acceleration: "2.8s", topSpeed: "260 km/h" },
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663671154805/SFq4Gge6GCtSFYAbh97xGF/porsche-taycan-electric-egLjME3p3v6cKnm684WZG7.webp",
    accent: "#4A9EFF",
    badge: "ELECTRIC",
  },
  {
    id: "cayenne",
    name: "Cayenne",
    tagline: "The Powerful SUV",
    description: "Versatility meets performance. The Cayenne delivers the thrill of a sports car with the practicality of an SUV.",
    specs: { power: "340 PS", acceleration: "5.9s", topSpeed: "243 km/h" },
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663671154805/SFq4Gge6GCtSFYAbh97xGF/porsche-cayenne-suv-Pfjv2cRV5LJwZ4Fv9jSik5.webp",
    accent: "#C8A96B",
    badge: "SUV",
  },
  {
    id: "panamera",
    name: "Panamera",
    tagline: "The Grand Tourer",
    description: "Luxury and performance in perfect harmony. The Panamera offers sports car dynamics with executive-class comfort.",
    specs: { power: "330 PS", acceleration: "5.3s", topSpeed: "270 km/h" },
    image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&q=80",
    accent: "#B8B8B8",
    badge: "LUXURY",
  },
  {
    id: "macan",
    name: "Macan",
    tagline: "The Compact SUV",
    description: "Agile. Dynamic. Electrifying. The all-electric Macan brings sports car performance to the compact SUV segment.",
    specs: { power: "408 PS", acceleration: "4.1s", topSpeed: "220 km/h" },
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",
    accent: "#C8A96B",
    badge: "ELECTRIC",
  },
];

function ModelCard({ model, index }: { model: typeof models[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
      className="model-card group cursor-pointer"
      style={{
        background: '#111111',
        border: `1px solid ${hovered ? model.accent + '40' : 'rgba(255,255,255,0.06)'}`,
        transition: 'all 0.4s cubic-bezier(0.23, 1, 0.32, 1)',
        boxShadow: hovered ? `0 20px 60px rgba(0,0,0,0.5), 0 0 40px ${model.accent}15` : 'none',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => toast.info(`${model.name} — Coming Soon`, {
        description: "Full model details will be available soon.",
      })}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
        <img
          src={model.image}
          alt={`Porsche ${model.name}`}
          className="w-full h-full object-cover transition-transform duration-700"
          style={{ 
            transform: hovered ? 'scale(1.08)' : 'scale(1)',
            opacity: imageLoaded ? 1 : 0,
            transition: 'transform 0.7s cubic-bezier(0.23, 1, 0.32, 1), opacity 0.5s ease'
          }}
          onLoad={() => setImageLoaded(true)}
        />
        {/* Image overlay */}
        <div 
          className="absolute inset-0 transition-opacity duration-400"
          style={{ 
            background: `linear-gradient(to top, rgba(10,10,10,0.8) 0%, rgba(10,10,10,0.1) 60%, transparent 100%)`,
            opacity: hovered ? 0.7 : 0.5
          }}
        />
        
        {/* Badge */}
        <div 
          className="absolute top-4 left-4 px-2 py-1"
          style={{
            background: 'rgba(10,10,10,0.8)',
            backdropFilter: 'blur(10px)',
            border: `1px solid ${model.accent}40`,
          }}
        >
          <span 
            className="text-xs tracking-[0.2em]"
            style={{ 
              fontFamily: "'Inter Tight', sans-serif",
              fontWeight: 700,
              color: model.accent,
              fontSize: '0.6rem'
            }}
          >
            {model.badge}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 
              className="text-2xl mb-1"
              style={{ 
                fontFamily: "'Inter Tight', sans-serif",
                fontWeight: 800,
                color: '#F5F5F5',
                letterSpacing: '-0.01em'
              }}
            >
              {model.name}
            </h3>
            <p 
              className="text-xs tracking-[0.1em] uppercase"
              style={{ color: model.accent, fontFamily: "'Inter', sans-serif" }}
            >
              {model.tagline}
            </p>
          </div>
          <motion.div
            animate={{ x: hovered ? 4 : 0, opacity: hovered ? 1 : 0.4 }}
            transition={{ duration: 0.2 }}
            style={{ color: model.accent }}
          >
            <ArrowRight size={20} />
          </motion.div>
        </div>

        <p 
          className="text-sm mb-6 leading-relaxed"
          style={{ 
            color: 'rgba(245, 245, 245, 0.5)',
            fontFamily: "'Inter', sans-serif",
            fontWeight: 300
          }}
        >
          {model.description}
        </p>

        {/* Specs */}
        <div 
          className="grid grid-cols-3 gap-2 pt-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          {[
            { label: "Power", value: model.specs.power },
            { label: "0-100", value: model.specs.acceleration },
            { label: "Top Speed", value: model.specs.topSpeed },
          ].map((spec) => (
            <div key={spec.label} className="text-center">
              <div 
                className="text-sm font-bold mb-0.5"
                style={{ 
                  fontFamily: "'Inter Tight', sans-serif",
                  color: model.accent,
                  letterSpacing: '-0.01em'
                }}
              >
                {spec.value}
              </div>
              <div 
                className="text-xs"
                style={{ 
                  color: 'rgba(245, 245, 245, 0.35)',
                  fontFamily: "'Inter', sans-serif",
                  letterSpacing: '0.05em'
                }}
              >
                {spec.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function ModelsSection() {
  return (
    <section id="models" className="py-24 md:py-32" style={{ background: '#0A0A0A' }}>
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="mb-16 md:mb-20"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8" style={{ background: '#C8A96B' }} />
            <span className="label-luxury" style={{ color: '#C8A96B' }}>
              The Lineup
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 
              className="heading-section"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                color: '#F5F5F5',
                maxWidth: '600px',
                lineHeight: 1.05
              }}
            >
              CHOOSE YOUR
              <br />
              <span className="text-gold-gradient">PORSCHE</span>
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
              Five distinct models. One shared philosophy: 
              performance without compromise.
            </p>
          </div>
        </motion.div>

        {/* Models Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {/* Featured 911 - spans 2 columns */}
          <div className="md:col-span-2 lg:col-span-2">
            <ModelCard model={models[0]} index={0} />
          </div>
          {/* Taycan */}
          <div>
            <ModelCard model={models[1]} index={1} />
          </div>
          {/* Cayenne */}
          <div>
            <ModelCard model={models[2]} index={2} />
          </div>
          {/* Panamera */}
          <div>
            <ModelCard model={models[3]} index={3} />
          </div>
          {/* Macan */}
          <div>
            <ModelCard model={models[4]} index={4} />
          </div>
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 flex justify-center"
        >
          <button
            className="btn-luxury btn-outline-gold"
            onClick={() => toast.info("Full catalog coming soon")}
          >
            View All Models
            <ArrowRight size={14} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
