import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-primary relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <span className="text-[11px] tracking-[0.6em] uppercase text-accent mb-6 block font-medium">
              Welcome to Prestige
            </span>
            <h2 className="text-[40px] md:text-[60px] font-serif text-text-white leading-[1] tracking-tight mb-8">
              A Venue Designed For <span className="text-gradient-gold italic">Extraordinary</span> Celebrations
            </h2>
            
            <div className="space-y-6 text-text-muted font-light leading-relaxed text-lg">
              <p>
                Located in the heart of Shahjahanpur, Shalimar Garden offers an elegant setting for weddings, receptions, engagements, sangeet nights, anniversaries, and social gatherings. 
              </p>
              <p>
                Every event is thoughtfully curated to create unforgettable experiences for families and guests alike. With magnificent landscapes, majestic architecture, and impeccable hospitality, we transform your dreams into timeless realities.
              </p>
            </div>
            
            <div className="mt-16">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Signature_of_William_Shakespeare.svg/1200px-Signature_of_William_Shakespeare.svg.png" 
                alt="Signature" 
                className="h-10 w-auto opacity-30 invert"
              />
              <p className="mt-4 text-[9px] tracking-[0.2em] uppercase opacity-60 text-text-white">The Management</p>
            </div>
          </motion.div>
          
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="aspect-[4/5] overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop" 
                alt="Luxury Table Setup" 
                className="w-full h-full object-cover rounded-sm hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 border border-white/10 m-6 pointer-events-none"></div>
            </div>
            {/* Floating accent badge */}
            <div className="absolute -bottom-8 -left-8 md:-bottom-12 md:-left-12 w-40 h-40 bg-secondary rounded-full flex items-center justify-center border border-white/5 p-2">
              <div className="w-full h-full rounded-full border border-accent border-dashed flex flex-col items-center justify-center text-center animate-[spin_20s_linear_infinite]" style={{ animationDirection: 'reverse' }}>
                <span className="font-serif text-accent text-3xl block">10+</span>
                <span className="text-[0.6rem] uppercase tracking-widest text-text-muted mt-1 leading-tight">Years of<br/>Excellence</span>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
