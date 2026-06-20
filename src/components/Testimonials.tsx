import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Vikram & Anjali",
    event: "Wedding Ceremony",
    text: "Booking Shalimar Garden was the best decision for our wedding. The ambiance was royal, and the management ensured everything went flawlessly. Our guests are still talking about the grand setup."
  },
  {
    name: "The Sharma Family",
    event: "Reception Event",
    text: "An absolutely stunning property right in Shahjahanpur. The attention to detail, the lighting, and the massive lawn gave a very luxury 5-star feel to our son's reception."
  },
  {
    name: "Priyanka Khanna",
    event: "Sangeet Night",
    text: "From the decor customization to the dedicated team support, my Sangeet night was exactly out of a movie. The pavilion looked ethereal under the stars."
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <span className="text-[11px] tracking-[0.6em] uppercase text-accent mb-12 block font-medium">
          Guest Experiences
        </span>
        
        <div className="flex justify-center space-x-1 mb-8">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star key={star} className="w-4 h-4 text-accent fill-accent" />
          ))}
        </div>

        <div className="h-[200px] md:h-[150px] relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <p className="text-xl md:text-2xl font-serif text-text-white italic leading-relaxed mb-8">
                "{testimonials[current].text}"
              </p>
              <div>
                <p className="font-serif text-lg text-accent tracking-wide">{testimonials[current].name}</p>
                <p className="text-xs font-sans text-text-muted uppercase tracking-[0.2em] mt-1">{testimonials[current].event}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center space-x-3 mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                idx === current ? 'bg-accent w-6' : 'bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
