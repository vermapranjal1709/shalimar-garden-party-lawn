import { motion } from 'motion/react';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Location() {
  return (
    <section id="location" className="py-24 bg-secondary border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="text-center mb-16">
          <span className="text-[11px] tracking-[0.6em] uppercase text-accent mb-6 block font-medium">
            Visit Us
          </span>
          <h2 className="text-[40px] md:text-[60px] font-serif text-text-white leading-[1] tracking-tight mb-6">
            Conveniently Located In Shahjahanpur
          </h2>
          <div className="w-16 h-[1px] bg-accent mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1 space-y-8"
          >
            <div className="p-8 border border-white/5 bg-primary h-full">
              <h3 className="text-2xl font-serif text-text-white mb-8 tracking-wide">Contact Details</h3>
              
              <div className="space-y-6">
                <div className="flex items-start group">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0 mr-4 group-hover:bg-accent transition-colors">
                    <MapPin className="w-4 h-4 text-accent group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-sm uppercase tracking-widest text-text-white mb-2">Address</h4>
                    <p className="text-sm text-text-muted leading-relaxed font-light">
                      Shalimar Garden Party Lawn,<br/>
                      Near City Center, Main Road,<br/>
                      Shahjahanpur, Uttar Pradesh 242001
                    </p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0 mr-4 group-hover:bg-accent transition-colors">
                    <Phone className="w-4 h-4 text-accent group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-sm uppercase tracking-widest text-text-white mb-2">Phone</h4>
                    <p className="text-sm text-text-muted leading-relaxed font-light">
                      +91 98765 43210<br/>
                      +91 91234 56789
                    </p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0 mr-4 group-hover:bg-accent transition-colors">
                    <Mail className="w-4 h-4 text-accent group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-sm uppercase tracking-widest text-text-white mb-2">Email</h4>
                    <p className="text-sm text-text-muted leading-relaxed font-light hover:text-accent transition-colors cursor-pointer">
                      events@shalimargarden.com
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map Embed */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 relative h-[400px] lg:h-auto border border-white/5"
          >
            {/* Standard static map iframe placeholder for demonstration */}
            <iframe 
              title="Shalimar Garden Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14136.264771746206!2d79.8860269!3d27.8847849!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bcafb4ef72d1f%3A0x64e0dd127ba2f6c0!2sShahjahanpur%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1701140000000!5m2!1sen!2sin" 
              className="absolute inset-0 w-full h-full grayscale-[0.8] contrast-125 opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
              style={{ border: 0 }} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
