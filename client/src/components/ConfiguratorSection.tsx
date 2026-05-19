/**
 * ConfiguratorSection - Porsche Car Configurator Preview
 * Design: Interactive UI with color/wheel/interior selectors
 * Features: Color picker, wheel selector, interior preview, live price update
 */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronRight } from "lucide-react";
import { toast } from "sonner";

const carColors = [
  { id: "black", name: "Jet Black Metallic", hex: "#1A1A1A", price: 0 },
  { id: "silver", name: "GT Silver Metallic", hex: "#C0C0C0", price: 1200 },
  { id: "white", name: "Carrara White Metallic", hex: "#F0EDE8", price: 1200 },
  { id: "red", name: "Guards Red", hex: "#8B1A1A", price: 0 },
  { id: "blue", name: "Gentian Blue Metallic", hex: "#1B3A6B", price: 1200 },
  { id: "gold", name: "Python Green Metallic", hex: "#4A5C2A", price: 2800 },
  { id: "racing", name: "Racing Yellow", hex: "#D4A017", price: 0 },
  { id: "chalk", name: "Chalk", hex: "#C8C4BC", price: 1200 },
];

const wheels = [
  { id: "standard", name: "21\" RS Spyder Design", description: "Lightweight forged aluminum", price: 0 },
  { id: "carbon", name: "21\" Carbon Weave", description: "Full carbon fiber construction", price: 4800 },
  { id: "gold", name: "21\" Exclusive Design Gold", description: "Gold anodized finish", price: 3200 },
  { id: "satin", name: "21\" Satin Platinum", description: "Satin platinum finish", price: 2400 },
];

const interiors = [
  { id: "black", name: "Black Leather", description: "Full leather interior in black", price: 0, img: "https://d2xsxph8kpxj0f.cloudfront.net/310519663671154805/SFq4Gge6GCtSFYAbh97xGF/porsche-interior-luxury-VEWLTxjekVMf5BQ9FoQpuw.webp" },
  { id: "cognac", name: "Cognac Leather", description: "Premium cognac leather", price: 3200, img: "https://d2xsxph8kpxj0f.cloudfront.net/310519663671154805/SFq4Gge6GCtSFYAbh97xGF/porsche-interior-luxury-VEWLTxjekVMf5BQ9FoQpuw.webp" },
  { id: "carbon", name: "Carbon & Alcantara", description: "Race-inspired carbon fiber trim", price: 5600, img: "https://d2xsxph8kpxj0f.cloudfront.net/310519663671154805/SFq4Gge6GCtSFYAbh97xGF/porsche-interior-luxury-VEWLTxjekVMf5BQ9FoQpuw.webp" },
];

const BASE_PRICE = 229800;

export default function ConfiguratorSection() {
  const [selectedColor, setSelectedColor] = useState(carColors[0]);
  const [selectedWheel, setSelectedWheel] = useState(wheels[0]);
  const [selectedInterior, setSelectedInterior] = useState(interiors[0]);
  const [activeTab, setActiveTab] = useState<"color" | "wheels" | "interior">("color");

  const totalPrice = BASE_PRICE + selectedColor.price + selectedWheel.price + selectedInterior.price;

  const formatPrice = (price: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(price);

  return (
    <section id="configurator" className="py-24 md:py-32" style={{ background: '#0D0D0D' }}>
      <div className="divider-gold mb-0" />
      
      <div className="container pt-20">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="mb-16 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8" style={{ background: '#C8A96B' }} />
            <span className="label-luxury" style={{ color: '#C8A96B' }}>
              Configurator
            </span>
            <div className="h-px w-8" style={{ background: '#C8A96B' }} />
          </div>
          <h2 
            className="heading-section mb-4"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              color: '#F5F5F5',
            }}
          >
            BUILD YOUR
            <br />
            <span className="text-gold-gradient">DREAM PORSCHE</span>
          </h2>
          <p 
            style={{ 
              color: 'rgba(245, 245, 245, 0.45)',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 300,
              maxWidth: '400px',
              margin: '0 auto'
            }}
          >
            Personalize every detail. Create the Porsche that is uniquely yours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Car Preview */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-3"
          >
            <div 
              className="relative overflow-hidden"
              style={{ 
                background: '#111',
                border: '1px solid rgba(255,255,255,0.06)',
                aspectRatio: '16/10'
              }}
            >
              {/* Car Image */}
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663671154805/SFq4Gge6GCtSFYAbh97xGF/hero-porsche-911-hdvkmwRdhw7pv88EggACPS.webp"
                alt="Porsche 911 Configurator"
                className="w-full h-full object-cover"
                style={{ objectPosition: 'center 40%' }}
              />
              
              {/* Color tint overlay */}
              <div 
                className="absolute inset-0 mix-blend-color transition-all duration-700"
                style={{ 
                  background: selectedColor.hex,
                  opacity: selectedColor.id === 'black' ? 0 : 0.15
                }}
              />

              {/* Dark gradient */}
              <div 
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to top, rgba(10,10,10,0.6) 0%, transparent 60%)'
                }}
              />

              {/* Selected Color Badge */}
              <div 
                className="absolute top-4 right-4 flex items-center gap-2 px-3 py-2"
                style={{
                  background: 'rgba(10,10,10,0.85)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(200,169,107,0.2)'
                }}
              >
                <div 
                  className="w-3 h-3 rounded-full border"
                  style={{ 
                    background: selectedColor.hex,
                    borderColor: 'rgba(255,255,255,0.2)'
                  }}
                />
                <span 
                  className="text-xs"
                  style={{ 
                    color: 'rgba(245,245,245,0.7)',
                    fontFamily: "'Inter', sans-serif"
                  }}
                >
                  {selectedColor.name}
                </span>
              </div>

              {/* Price Display */}
              <div className="absolute bottom-4 left-4">
                <div 
                  className="text-xs mb-1"
                  style={{ 
                    color: 'rgba(245,245,245,0.4)',
                    fontFamily: "'Inter', sans-serif",
                    letterSpacing: '0.1em'
                  }}
                >
                  CONFIGURED PRICE
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={totalPrice}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="text-2xl font-bold"
                    style={{ 
                      fontFamily: "'Inter Tight', sans-serif",
                      color: '#C8A96B',
                      letterSpacing: '-0.02em'
                    }}
                  >
                    {formatPrice(totalPrice)}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Interior Preview */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              {interiors.map((interior) => (
                <button
                  key={interior.id}
                  onClick={() => setSelectedInterior(interior)}
                  className="relative overflow-hidden group"
                  style={{
                    border: selectedInterior.id === interior.id 
                      ? '1px solid #C8A96B' 
                      : '1px solid rgba(255,255,255,0.06)',
                    aspectRatio: '16/9',
                    transition: 'border-color 0.3s ease'
                  }}
                >
                  <img
                    src={interior.img}
                    alt={interior.name}
                    className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105"
                  />
                  <div 
                    className="absolute inset-0 flex items-end p-2"
                    style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)' }}
                  >
                    <span 
                      className="text-xs"
                      style={{ 
                        color: selectedInterior.id === interior.id ? '#C8A96B' : 'rgba(245,245,245,0.6)',
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.6rem'
                      }}
                    >
                      {interior.name}
                    </span>
                  </div>
                  {selectedInterior.id === interior.id && (
                    <div 
                      className="absolute top-2 right-2 w-4 h-4 rounded-full flex items-center justify-center"
                      style={{ background: '#C8A96B' }}
                    >
                      <Check size={10} color="#0A0A0A" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Options Panel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-2"
          >
            {/* Tab Selector */}
            <div 
              className="flex mb-8"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}
            >
              {(["color", "wheels", "interior"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="flex-1 py-3 text-xs tracking-[0.15em] uppercase transition-all duration-300"
                  style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontWeight: 600,
                    color: activeTab === tab ? '#C8A96B' : 'rgba(245,245,245,0.35)',
                    borderBottom: activeTab === tab ? '2px solid #C8A96B' : '2px solid transparent',
                    marginBottom: '-1px'
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Color Options */}
            <AnimatePresence mode="wait">
              {activeTab === "color" && (
                <motion.div
                  key="color"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="grid grid-cols-4 gap-3 mb-6">
                    {carColors.map((color) => (
                      <button
                        key={color.id}
                        onClick={() => setSelectedColor(color)}
                        className="group flex flex-col items-center gap-2"
                      >
                        <div 
                          className="w-full aspect-square rounded-sm transition-all duration-300"
                          style={{
                            background: color.hex,
                            border: selectedColor.id === color.id 
                              ? '2px solid #C8A96B' 
                              : '2px solid rgba(255,255,255,0.1)',
                            boxShadow: selectedColor.id === color.id 
                              ? '0 0 12px rgba(200,169,107,0.4)' 
                              : 'none'
                          }}
                        />
                        <span 
                          className="text-center leading-tight"
                          style={{ 
                            fontSize: '0.55rem',
                            color: selectedColor.id === color.id ? '#C8A96B' : 'rgba(245,245,245,0.35)',
                            fontFamily: "'Inter', sans-serif"
                          }}
                        >
                          {color.name.split(' ')[0]}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div 
                    className="p-4"
                    style={{ 
                      background: 'rgba(200,169,107,0.05)',
                      border: '1px solid rgba(200,169,107,0.15)'
                    }}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <div 
                          className="text-sm font-semibold mb-1"
                          style={{ color: '#F5F5F5', fontFamily: "'Inter Tight', sans-serif" }}
                        >
                          {selectedColor.name}
                        </div>
                        <div 
                          className="text-xs"
                          style={{ color: 'rgba(245,245,245,0.4)', fontFamily: "'Inter', sans-serif" }}
                        >
                          Exterior Color
                        </div>
                      </div>
                      <div 
                        className="text-sm font-bold"
                        style={{ color: '#C8A96B', fontFamily: "'Inter Tight', sans-serif" }}
                      >
                        {selectedColor.price === 0 ? 'Included' : `+${formatPrice(selectedColor.price)}`}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Wheel Options */}
              {activeTab === "wheels" && (
                <motion.div
                  key="wheels"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-3"
                >
                  {wheels.map((wheel) => (
                    <button
                      key={wheel.id}
                      onClick={() => setSelectedWheel(wheel)}
                      className="w-full flex items-center justify-between p-4 text-left transition-all duration-300"
                      style={{
                        background: selectedWheel.id === wheel.id ? 'rgba(200,169,107,0.08)' : 'rgba(255,255,255,0.02)',
                        border: selectedWheel.id === wheel.id ? '1px solid rgba(200,169,107,0.4)' : '1px solid rgba(255,255,255,0.06)',
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                          style={{ borderColor: selectedWheel.id === wheel.id ? '#C8A96B' : 'rgba(255,255,255,0.2)' }}
                        >
                          {selectedWheel.id === wheel.id && (
                            <div className="w-2 h-2 rounded-full" style={{ background: '#C8A96B' }} />
                          )}
                        </div>
                        <div>
                          <div 
                            className="text-sm font-semibold"
                            style={{ 
                              color: selectedWheel.id === wheel.id ? '#F5F5F5' : 'rgba(245,245,245,0.6)',
                              fontFamily: "'Inter Tight', sans-serif"
                            }}
                          >
                            {wheel.name}
                          </div>
                          <div 
                            className="text-xs"
                            style={{ color: 'rgba(245,245,245,0.35)', fontFamily: "'Inter', sans-serif" }}
                          >
                            {wheel.description}
                          </div>
                        </div>
                      </div>
                      <div 
                        className="text-sm font-bold flex-shrink-0"
                        style={{ color: '#C8A96B', fontFamily: "'Inter Tight', sans-serif" }}
                      >
                        {wheel.price === 0 ? 'Std.' : `+${formatPrice(wheel.price)}`}
                      </div>
                    </button>
                  ))}
                </motion.div>
              )}

              {/* Interior Options */}
              {activeTab === "interior" && (
                <motion.div
                  key="interior"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-3"
                >
                  {interiors.map((interior) => (
                    <button
                      key={interior.id}
                      onClick={() => setSelectedInterior(interior)}
                      className="w-full flex items-center gap-4 p-4 text-left transition-all duration-300"
                      style={{
                        background: selectedInterior.id === interior.id ? 'rgba(200,169,107,0.08)' : 'rgba(255,255,255,0.02)',
                        border: selectedInterior.id === interior.id ? '1px solid rgba(200,169,107,0.4)' : '1px solid rgba(255,255,255,0.06)',
                      }}
                    >
                      <img
                        src={interior.img}
                        alt={interior.name}
                        className="w-16 h-12 object-cover flex-shrink-0"
                      />
                      <div className="flex-1">
                        <div 
                          className="text-sm font-semibold mb-0.5"
                          style={{ 
                            color: selectedInterior.id === interior.id ? '#F5F5F5' : 'rgba(245,245,245,0.6)',
                            fontFamily: "'Inter Tight', sans-serif"
                          }}
                        >
                          {interior.name}
                        </div>
                        <div 
                          className="text-xs"
                          style={{ color: 'rgba(245,245,245,0.35)', fontFamily: "'Inter', sans-serif" }}
                        >
                          {interior.description}
                        </div>
                      </div>
                      <div 
                        className="text-sm font-bold flex-shrink-0"
                        style={{ color: '#C8A96B', fontFamily: "'Inter Tight', sans-serif" }}
                      >
                        {interior.price === 0 ? 'Std.' : `+${formatPrice(interior.price)}`}
                      </div>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Summary */}
            <div 
              className="mt-8 p-6"
              style={{ 
                background: 'rgba(28,28,28,0.8)',
                border: '1px solid rgba(200,169,107,0.15)'
              }}
            >
              <div className="flex justify-between items-center mb-4">
                <span 
                  className="text-xs tracking-[0.15em] uppercase"
                  style={{ color: 'rgba(245,245,245,0.4)', fontFamily: "'Inter', sans-serif" }}
                >
                  Total Configuration
                </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={totalPrice}
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="text-xl font-bold"
                    style={{ 
                      color: '#C8A96B',
                      fontFamily: "'Inter Tight', sans-serif",
                      letterSpacing: '-0.02em'
                    }}
                  >
                    {formatPrice(totalPrice)}
                  </motion.span>
                </AnimatePresence>
              </div>
              <button
                className="btn-luxury btn-gold w-full justify-center"
                onClick={() => toast.success("Configuration saved!", {
                  description: "A Porsche advisor will contact you shortly."
                })}
              >
                Request a Quote
                <ChevronRight size={14} />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
