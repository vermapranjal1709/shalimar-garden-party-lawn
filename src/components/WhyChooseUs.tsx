import { motion } from 'motion/react';
import { MapPin, CalendarCheck, Users, Settings, PartyPopper, CheckCircle2 } from 'lucide-react';

const reasons = [
  {
    title: "Elegant Event Spaces",
    desc: "Meticulously maintained lawns and pavilions.",
    icon: PartyPopper
  },
  {
    title: "Prime Shahjahanpur Location",
    desc: "Easily accessible for local and out-of-town guests.",
    icon: MapPin
  },
  {
    title: "Custom Event Planning",
    desc: "Dedicated planners to bring your vision to life.",
    icon: CalendarCheck
  },
  {
    title: "Professional Hospitality",
    desc: "Experienced staff trained in 5-star service standards.",
    icon: Users
  },
  {
    title: "Flexible Decor Options",
    desc: "Work with premier decorators to craft your theme.",
    icon: Settings
  },
  {
    title: "Memorable Experiences",
    desc: "Every detail crafted to exceed your expectations.",
    icon: CheckCircle2
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-secondary border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-[11px] tracking-[0.6em] uppercase text-accent mb-6 block font-medium">
            The Shalimar Difference
          </span>
          <h2 className="text-[40px] md:text-[60px] font-serif text-text-white leading-[1] tracking-tight mb-6">
            Why Choose Shalimar Garden
          </h2>
          <div className="w-16 h-[1px] bg-accent mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="p-8 border border-white/5 hover:border-accent/30 transition-colors bg-[#111111] group"
            >
              <div className="w-12 h-12 mb-6">
                <reason.icon className="w-full h-full text-accent/70 group-hover:text-accent transition-colors duration-300" strokeWidth={1} />
              </div>
              <h3 className="text-xl font-serif text-text-white mb-3 tracking-wide">{reason.title}</h3>
              <p className="text-sm text-text-muted font-light leading-relaxed">
                {reason.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
