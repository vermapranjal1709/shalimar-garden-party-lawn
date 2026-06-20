import { motion } from 'motion/react';

const stats = [
  { id: 1, value: "500+", label: "Weddings Hosted" },
  { id: 2, value: "10,000+", label: "Guests Celebrated" },
  { id: 3, value: "24,000 ft²", label: "The Grand Lawn" },
  { id: 4, value: "5-Star", label: "Hospitality Rating" }
];

export default function Stats() {
  return (
    <section className="bg-secondary border-t border-accent/20 z-20 relative px-6 md:px-12">
      <div className="flex flex-col md:flex-row w-full max-w-7xl mx-auto">
        {stats.map((stat, index) => (
          <motion.div 
            key={stat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className={`flex-1 flex flex-col gap-1 py-10 md:px-10 justify-center items-center text-center md:items-start md:text-left ${
              index !== stats.length - 1 ? 'border-b md:border-b-0 md:border-r border-accent/10' : ''
            }`}
          >
            <span className="text-3xl font-serif text-accent">{stat.value}</span>
            <span className="text-[9px] tracking-[0.2em] uppercase opacity-60 text-text-white mt-1">{stat.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
