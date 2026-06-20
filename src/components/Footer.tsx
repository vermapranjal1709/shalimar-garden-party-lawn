import { Instagram, Facebook, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex flex-col mb-6">
              <span className="text-2xl font-serif tracking-[0.1em] text-accent italic">Shalimar Garden</span>
              <span className="text-[8px] tracking-[0.5em] uppercase mt-1 opacity-80 text-text-white">Party Lawn & Resort</span>
            </div>
            <p className="text-sm font-light text-text-muted leading-relaxed mb-6 pe-4">
              Shahjahanpur's most prestigious destination for royal weddings, grand receptions, and extraordinary celebrations.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent hover:text-primary transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent hover:text-primary transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#location" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent hover:text-primary transition-all">
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold mb-6 text-text-white">Experiences</h4>
            <ul className="space-y-4">
              {['Weddings', 'Receptions', 'Engagements', 'Corporate Events'].map((link) => (
                <li key={link}>
                  <a href="#experiences" className="text-sm font-light text-text-muted hover:text-accent transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Directory */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold mb-6 text-text-white">Directory</h4>
            <ul className="space-y-4">
              {['Our Venues', 'Gallery', 'About Us', 'Contact'].map((link, idx) => (
                <li key={link}>
                  <a href={['#venues', '#gallery', '#about', '#contact'][idx]} className="text-sm font-light text-text-muted hover:text-accent transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold mb-6 text-text-white">Connect</h4>
            <ul className="space-y-4 text-sm font-light text-text-muted">
              <li>
                <span className="block text-white/50 mb-1 text-xs uppercase tracking-wider">Call Us</span>
                <a href="tel:+919876543210" className="hover:text-accent transition-colors">+91 98765 43210</a>
              </li>
              <li>
                <span className="block text-white/50 mb-1 text-xs uppercase tracking-wider">WhatsApp</span>
                <a href="https://wa.me/919123456789" target="_blank" rel="noopener noreferrer" className="hover:text-[#25D366] transition-colors">+91 91234 56789</a>
              </li>
              <li>
                <span className="block text-white/50 mb-1 text-xs uppercase tracking-wider">Email</span>
                <a href="mailto:events@shalimargarden.com" className="hover:text-accent transition-colors">events@shalimargarden.com</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs font-light text-text-muted uppercase tracking-widest">
            &copy; {new Date().getFullYear()} Shalimar Garden. All Rights Reserved.
          </p>
          <div className="flex space-x-6 text-xs text-text-muted font-light">
            <a href="#" className="hover:text-text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
