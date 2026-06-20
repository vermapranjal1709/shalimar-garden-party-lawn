import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Venues', href: '#venues' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${
        isScrolled 
          ? 'bg-[#0F0F0F]/90 backdrop-blur-md border-accent/20 py-6' 
          : 'bg-gradient-to-b from-[#0F0F0F]/80 to-transparent py-8 border-accent/20'
      }`}
    >
      <div className="w-full px-6 md:px-12 flex justify-between items-center relative">
        {/* Left side links / info */}
        <div className="hidden md:flex items-center gap-10">
          <span className="text-[10px] tracking-[0.3em] uppercase opacity-60 font-semibold text-text-white">Shahjahanpur / UP</span>
          <div className="flex gap-8">
            {navLinks.slice(0, 2).map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-xs tracking-widest uppercase hover:text-accent transition-colors text-text-white"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Center Logo */}
        <div className="md:absolute md:left-1/2 md:-translate-x-1/2 flex flex-col items-center">
          <span className="text-2xl font-serif tracking-[0.1em] text-accent italic">Shalimar Garden</span>
          <span className="text-[8px] tracking-[0.5em] uppercase -mt-1 opacity-80 text-text-white">Party Lawn & Resort</span>
        </div>

        {/* Right side links / CTA */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex gap-8">
            {navLinks.slice(2, 4).map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-xs tracking-widest uppercase hover:text-accent transition-colors text-text-white font-medium"
              >
                {link.name}
              </a>
            ))}
          </div>
          <a 
            href="#contact"
            className="px-6 py-2 border border-accent text-accent text-[10px] tracking-[0.2em] uppercase font-bold hover:bg-accent hover:text-black transition-all"
          >
            Plan Your Celebration
          </a>
        </div>

        {/* Mobile menu button */}
        <button 
          className="md:hidden text-white/90 hover:text-accent transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-[#0F0F0F] border-b border-accent/20 shadow-2xl md:hidden"
          >
            <div className="flex flex-col px-6 py-8 space-y-6 items-center text-center">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-serif tracking-[0.2em] uppercase hover:text-accent transition-colors border-b border-white/5 pb-4 w-full"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-block mt-4 px-6 py-3 border border-accent text-accent uppercase text-[10px] tracking-[0.2em] font-bold hover:bg-accent hover:text-black transition-all"
              >
                Plan Your Celebration
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
