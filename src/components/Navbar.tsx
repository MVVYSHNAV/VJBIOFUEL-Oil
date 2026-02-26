import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled ? 'glass-card py-4' : 'py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#" className="font-display text-xl md:text-2xl font-semibold tracking-tight text-foreground">
          VJ<span className="text-gradient-gold">BIOFUEL</span>
        </a>

        <div className="hidden md:flex items-center gap-10">
          {['Process', 'Impact', 'Sustainability', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="body-sm text-muted-foreground hover:text-primary transition-colors duration-300 uppercase tracking-widest"
            >
              {item}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:inline-flex px-6 py-2.5 rounded-sm bg-primary text-primary-foreground body-sm uppercase tracking-widest hover:bg-gold-light transition-colors duration-300"
        >
          Partner With Us
        </a>
      </div>
    </nav>
  );
}
