import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

const categories = ["All", "Weddings", "Receptions", "Decor", "Night Events"];

const galleryImages = [
  { id: 1, src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop", category: "Weddings", span: "md:col-span-2 md:row-span-2" },
  { id: 2, src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=2069&auto=format&fit=crop", category: "Receptions", span: "col-span-1 row-span-1" },
  { id: 3, src: "https://images.unsplash.com/photo-1544281146-5f50cddbacce?q=80&w=2070&auto=format&fit=crop", category: "Weddings", span: "col-span-1 row-span-1" },
  { id: 4, src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop", category: "Decor", span: "md:col-span-2 row-span-1" },
  { id: 5, src: "https://images.unsplash.com/photo-1510076857177-7470076d4098?q=80&w=2072&auto=format&fit=crop", category: "Night Events", span: "col-span-1 row-span-1" },
  { id: 6, src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=2070&auto=format&fit=crop", category: "Decor", span: "col-span-1 row-span-1" },
  { id: 7, src: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop", category: "Weddings", span: "col-span-1 row-span-1" },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredImages = activeCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <section id="gallery" className="py-24 bg-primary relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-[11px] tracking-[0.6em] uppercase text-accent mb-6 block font-medium">
            Our Portfolio
          </span>
          <h2 className="text-[40px] md:text-[60px] font-serif text-text-white leading-[1] tracking-tight mb-6">
            Moments That Last Forever
          </h2>
          <div className="w-16 h-[1px] bg-accent mx-auto mb-10"></div>
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs uppercase tracking-[0.15em] transition-colors pb-1 border-b ${
                  activeCategory === cat 
                    ? 'text-accent border-accent' 
                    : 'text-text-muted border-transparent hover:text-text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry/Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
          <AnimatePresence>
            {filteredImages.map((img) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={img.id}
                className={`relative group overflow-hidden cursor-pointer ${img.span} max-md:col-span-1 max-md:row-span-1`}
                onClick={() => setSelectedImage(img.src)}
              >
                <img 
                  src={img.src} 
                  alt="Gallery Item" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-text-white font-serif italic text-xl tracking-wide">{img.category}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors p-2"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage} 
              alt="Lightbox" 
              className="max-w-full max-h-[90vh] object-contain border border-white/10 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
