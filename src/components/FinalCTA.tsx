import { motion } from 'motion/react';
import { ChevronRight, MessageCircle } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section id="contact" className="relative py-32 flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop")',
        }}
      />
      <div className="absolute inset-0 bg-primary/90 backdrop-blur-[2px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[11px] tracking-[0.6em] uppercase text-accent mb-6 block font-medium">
            Your Dream Event Awaits
          </span>
          
          <h2 className="text-[40px] md:text-[60px] font-serif text-text-white leading-[1] tracking-tight mb-8">
            Begin Your Celebration Journey
          </h2>
          
          <p className="text-text-muted text-lg font-light leading-relaxed mb-12 max-w-2xl mx-auto">
            Let our team help create a wedding experience that reflects your vision, traditions, and dreams. Reserve your dates for Shahjahanpur's most prestigious venue.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href="mailto:events@shalimargarden.com"
              className="w-full sm:w-auto px-10 py-5 bg-accent text-black font-bold uppercase tracking-[0.25em] text-xs hover:bg-text-white transition-all flex items-center justify-center group"
            >
              Schedule A Venue Tour
              <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <a 
              href="https://wa.me/919123456789"
              className="w-full sm:w-auto px-10 py-5 border border-[#25D366] text-[#25D366] font-bold uppercase tracking-[0.25em] text-xs hover:bg-[#25D366] hover:text-white transition-all flex items-center justify-center group"
            >
              <MessageCircle className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
