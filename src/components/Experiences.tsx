import { motion } from 'motion/react';
import { Heart, GlassWater, Music, Camera, Sparkles, Award } from 'lucide-react';

const experiences = [
  {
    title: "Weddings",
    desc: "Grand ceremonies tailored to perfection.",
    image: "https://images.unsplash.com/photo-1544281146-5f50cddbacce?q=80&w=2070&auto=format&fit=crop",
    icon: Heart
  },
  {
    title: "Receptions",
    desc: "Sophisticated evenings of dining and dancing.",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=2069&auto=format&fit=crop",
    icon: GlassWater
  },
  {
    title: "Sangeet & Mehendi",
    desc: "Vibrant festivities filled with music and color.",
    image: "https://images.unsplash.com/photo-1582294154466-9e9095bb1251?q=80&w=2070&auto=format&fit=crop",
    icon: Music
  },
  {
    title: "Haldi",
    desc: "Traditional rituals in a beautiful setting.",
    image: "https://images.unsplash.com/photo-1598506161821-2a1c7eb1df20?q=80&w=2072&auto=format&fit=crop",
    icon: Sparkles
  },
  {
    title: "Engagements",
    desc: "Intimate and elegant ring exchange ceremonies.",
    image: "https://images.unsplash.com/photo-1498068994511-b45ab10069dc?q=80&w=2070&auto=format&fit=crop",
    icon: Camera
  },
  {
    title: "Corporate Events",
    desc: "Professional gatherings and grand galas.",
    image: "https://images.unsplash.com/photo-1505362892978-4ec848aeb644?q=80&w=2070&auto=format&fit=crop",
    icon: Award
  }
];

export default function Experiences() {
  return (
    <section id="experiences" className="py-24 bg-secondary border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="text-center justify-center items-center flex flex-col mb-16">
          <span className="text-[11px] tracking-[0.6em] uppercase text-accent mb-6 block font-medium">
            Signature Experiences
          </span>
          <h2 className="text-[40px] md:text-[60px] font-serif text-text-white leading-[1] tracking-tight mb-6">
            Celebrate Every Chapter
          </h2>
          <div className="w-16 h-[1px] bg-accent mx-auto mb-6"></div>
          <p className="text-text-muted max-w-2xl mx-auto font-light">
            From intimate gatherings to grand celebrations, our versatile spaces are the perfect canvas for your events.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative h-[400px] overflow-hidden cursor-pointer"
            >
              <img 
                src={exp.image} 
                alt={exp.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="w-12 h-12 bg-primary/80 backdrop-blur-sm border border-white/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-accent group-hover:border-accent transition-colors duration-500">
                  <exp.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-2xl font-serif text-text-white mb-2">{exp.title}</h3>
                <p className="text-text-muted font-light opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {exp.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
