import { motion } from 'motion/react';
import { Quote as QuoteIcon } from 'lucide-react';

export default function FeaturedQuote() {
  return (
    <section className="py-32 bg-secondary/80 relative overflow-hidden flex items-center justify-center border-y border-white/5">
      {/* Background aesthetic */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }}></div>
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-transparent to-primary"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-8 flex justify-center"
        >
          <QuoteIcon className="w-12 h-12 text-accent/50" />
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-[40px] md:text-[60px] font-serif text-text-white leading-[1.1] tracking-tight italic font-light"
        >
          "Every celebration deserves a setting as <span className="text-accent">extraordinary</span> as the occasion itself."
        </motion.h2>

        <motion.div 
          initial={{ opacity: 0, width: 0 }}
          whileInView={{ opacity: 1, width: "100px" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="h-[1px] bg-accent mx-auto mt-12"
        />
      </div>
    </section>
  );
}
