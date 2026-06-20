import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

const venues = [
  {
    name: "The Grand Lawn",
    desc: "A magnificent outdoor setting designed for lavish wedding ceremonies and grand receptions.",
    features: [
      "Spacious Open-Air Venue",
      "Custom Decor Possibilities",
      "Premium Lighting Arrangements",
      "Dedicated Stage Area"
    ],
    image: "https://images.unsplash.com/photo-1510076857177-7470076d4098?q=80&w=2072&auto=format&fit=crop"
  },
  {
    name: "Royal Reception Arena",
    desc: "Designed for sophisticated celebrations and memorable evenings, offering an elegant semi-covered layout.",
    features: [
      "Weather-proof Canopy",
      "Crystal Chandeliers",
      "Luxury Seating Area",
      "Premium Acoustics"
    ],
    image: "https://images.unsplash.com/photo-1549488344-c46b19a1db6c?q=80&w=2070&auto=format&fit=crop"
  },
  {
    name: "Celebration Pavilion",
    desc: "Perfect for intimate gatherings, pre-wedding ceremonies, and private corporate meetups.",
    features: [
      "Intimate Setting",
      "Climate Controlled",
      "Attached Dining Area",
      "Seamless Service"
    ],
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop"
  }
];

export default function Venues() {
  return (
    <section id="venues" className="py-24 bg-primary relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <span className="text-[11px] tracking-[0.6em] uppercase text-accent mb-6 block font-medium">
            Our Spaces
          </span>
          <h2 className="text-[40px] md:text-[60px] font-serif text-text-white leading-[1] tracking-tight mb-6">
            Venue Showcase
          </h2>
          <div className="w-16 h-[1px] bg-accent mx-auto"></div>
        </div>

        <div className="space-y-32">
          {venues.map((venue, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div key={idx} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-20 items-center`}>
                
                {/* Image */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className="w-full lg:w-1/2"
                >
                  <div className="relative aspect-[4/3] overflow-hidden group">
                    <img 
                      src={venue.image} 
                      alt={venue.name} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 border border-white/20 m-4 pointer-events-none transition-transform duration-500 group-hover:scale-95"></div>
                  </div>
                </motion.div>

                {/* Content */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className="w-full lg:w-1/2"
                >
                  <h3 className="text-3xl lg:text-4xl font-serif text-text-white mb-6">{venue.name}</h3>
                  <p className="text-text-muted font-light leading-relaxed mb-8">
                    {venue.desc}
                  </p>
                  
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 text-sm font-light text-text-white/80">
                    {venue.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <a 
                    href="#contact" 
                    className="inline-flex items-center text-xs uppercase tracking-[0.2em] font-medium text-accent hover:text-text-white transition-colors group"
                  >
                    Explore Venue 
                    <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </motion.div>
                
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
