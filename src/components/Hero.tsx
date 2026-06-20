import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const headlines = [
  "Where Royal Weddings Become Timeless Memories",
  "Shahjahanpur's Most Prestigious Wedding Destination",
  "The Art of Grand Celebrations"
];

export default function Hero() {
  const [currentHeadline, setCurrentHeadline] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeadline((prev) => (prev + 1) % headlines.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative flex-1 flex flex-col items-center justify-center w-full min-h-screen overflow-hidden px-6 lg:px-20">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0F0F0F]/80 to-[#0F0F0F] z-10" />
      <div 
        className="absolute top-0 left-0 w-full h-[80%] bg-cover bg-center opacity-30 grayscale"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=2070")',
          backgroundAttachment: 'fixed',
        }}
      />

      {/* Content */}
      <div className="relative z-20 text-center max-w-4xl mt-20 md:mt-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <span className="text-[11px] tracking-[0.6em] uppercase text-accent mb-8 block font-medium">
            Est. 1998 — THE ART OF GRAND CELEBRATIONS
          </span>
          
          <div className="h-[160px] md:h-[220px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.h1
                key={currentHeadline}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.8, ease: 'easeInOut' }}
                className="text-[44px] md:text-[60px] lg:text-[80px] font-serif leading-[0.9] tracking-tight text-text-white"
              >
                {currentHeadline === 0 ? (
                  <>Where <span className="italic">Royal Weddings</span> Become<br/>Timeless Memories</>
                ) : (
                   headlines[currentHeadline]
                )}
              </motion.h1>
            </AnimatePresence>
          </div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-text-muted text-lg max-w-2xl mx-auto font-light leading-relaxed mb-12"
          >
            Shahjahanpur's most prestigious destination for elegant weddings, receptions, and celebrations crafted with sophistication, grace, and timeless hospitality.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex flex-col sm:flex-row justify-center gap-6"
          >
            <a 
              href="#contact"
              className="px-10 py-5 bg-accent text-black text-xs tracking-[0.25em] uppercase font-bold hover:bg-text-white transition-all flex items-center justify-center"
            >
              Book A Venue Tour
            </a>
            <a 
              href="#venues"
              className="px-10 py-5 border border-text-white/30 text-text-white text-xs tracking-[0.25em] uppercase font-bold hover:bg-text-white/10 transition-all flex items-center justify-center"
            >
              View Brochure
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3"
      >
        <span className="text-[8px] tracking-[0.4em] uppercase opacity-40 text-text-white">Discover More</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent"></div>
      </motion.div>

      {/* Vertical Rail Text */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 z-20 hidden xl:block">
        <div className="rotate-[-90deg] origin-left text-[9px] tracking-[0.6em] uppercase opacity-30 whitespace-nowrap text-text-white">
          UNPARALLELED PRESTIGE & ROYAL HOSPITALITY
        </div>
      </div>
    </section>
  );
}
