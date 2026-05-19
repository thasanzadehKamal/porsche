/**
 * HeritageSection - Porsche Heritage & Story
 * Design: Elegant storytelling, black & white visuals, German engineering atmosphere
 * Features: Timeline, animated text reveal, cinematic imagery
 */
import { motion } from "framer-motion";

const milestones = [
  { year: "1948", title: "The Beginning", description: "Ferdinand Porsche builds the first Porsche 356 in a small garage in Gmünd, Austria." },
  { year: "1963", title: "The 911 is Born", description: "The iconic Porsche 911 debuts at the Frankfurt Motor Show, forever changing sports car design." },
  { year: "1972", title: "Racing Heritage", description: "Porsche wins Le Mans for the first time, beginning a legendary motorsport dynasty." },
  { year: "1998", title: "The Cayenne Era", description: "Porsche expands into SUVs with the Cayenne, redefining performance in a new segment." },
  { year: "2019", title: "Electric Future", description: "The Taycan launches as Porsche's first fully electric sports car, proving performance has no compromise." },
  { year: "2024", title: "75 Years Strong", description: "Porsche celebrates 75 years of innovation, passion, and the relentless pursuit of perfection." },
];

export default function HeritageSection() {
  return (
    <section id="heritage" className="relative overflow-hidden" style={{ background: '#080808' }}>
      <div className="divider-gold" />

      {/* Main Heritage Visual */}
      <div className="relative" style={{ minHeight: '70vh' }}>
        <motion.div
          initial={{ scale: 1.05 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
          className="absolute inset-0"
        >
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663671154805/SFq4Gge6GCtSFYAbh97xGF/porsche-heritage-bw-9TcBE43Jur3RS6RAmZEW5b.webp"
            alt="Porsche Heritage"
            className="w-full h-full object-cover"
            style={{ filter: 'grayscale(100%) contrast(1.1)' }}
          />
        </motion.div>

        {/* Overlay */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to right, rgba(8,8,8,0.9) 0%, rgba(8,8,8,0.6) 50%, rgba(8,8,8,0.3) 100%)'
          }}
        />

        {/* Content */}
        <div className="relative z-10 container py-24 md:py-32">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-8" style={{ background: '#C8A96B' }} />
                <span className="label-luxury" style={{ color: '#C8A96B' }}>
                  Since 1948
                </span>
              </div>
              <h2 
                className="heading-section mb-6"
                style={{
                  fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                  color: '#F5F5F5',
                  lineHeight: 1.05
                }}
              >
                75 YEARS OF
                <br />
                <span className="text-gold-gradient">PURE PASSION</span>
              </h2>
              <p 
                className="mb-8 leading-relaxed"
                style={{ 
                  color: 'rgba(245, 245, 245, 0.6)',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 300,
                  fontSize: '1rem',
                  lineHeight: 1.8
                }}
              >
                From a small garage in Austria to the world's most celebrated 
                sports car manufacturer. Every Porsche carries the DNA of 
                Ferdinand Porsche's original vision: to build the sports car 
                he always wanted to drive.
              </p>
              <p 
                className="leading-relaxed"
                style={{ 
                  color: 'rgba(245, 245, 245, 0.4)',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 300,
                  fontSize: '0.9rem',
                  lineHeight: 1.8
                }}
              >
                "In the beginning I looked around and could not find quite 
                the car I dreamed of. So I decided to build it myself."
              </p>
              <p 
                className="mt-2 text-xs tracking-[0.15em] uppercase"
                style={{ color: '#C8A96B', fontFamily: "'Inter', sans-serif" }}
              >
                — Ferdinand Porsche, 1948
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="container py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h3 
            className="heading-section"
            style={{
              fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
              color: '#F5F5F5',
            }}
          >
            THE PORSCHE TIMELINE
          </h3>
        </motion.div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {milestones.map((milestone, i) => (
            <motion.div
              key={milestone.year}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
              className="group relative p-6"
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.06)',
                transition: 'border-color 0.3s ease, background 0.3s ease'
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(200,169,107,0.3)';
                (e.currentTarget as HTMLDivElement).style.background = 'rgba(200,169,107,0.04)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.06)';
                (e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.02)';
              }}
            >
              {/* Year */}
              <div 
                className="text-4xl font-black mb-3"
                style={{ 
                  fontFamily: "'Inter Tight', sans-serif",
                  color: 'rgba(200,169,107,0.2)',
                  letterSpacing: '-0.03em',
                  lineHeight: 1,
                  transition: 'color 0.3s ease'
                }}
              >
                {milestone.year}
              </div>
              
              {/* Gold line */}
              <div 
                className="h-px mb-4 transition-all duration-500"
                style={{ 
                  background: 'linear-gradient(90deg, #C8A96B, transparent)',
                  width: '40px'
                }}
              />

              <h4 
                className="text-base font-bold mb-2"
                style={{ 
                  fontFamily: "'Inter Tight', sans-serif",
                  color: '#F5F5F5',
                  letterSpacing: '0.02em'
                }}
              >
                {milestone.title}
              </h4>
              <p 
                className="text-sm leading-relaxed"
                style={{ 
                  color: 'rgba(245, 245, 245, 0.45)',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 300
                }}
              >
                {milestone.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="divider-gold" />
    </section>
  );
}
