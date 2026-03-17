import { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Fuel Buyers', path: '/fuel-buyers' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled 
          ? 'glass-card py-4' 
          : 'py-6 bg-gradient-to-b from-background/60 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link to="/" className="font-display text-xl md:text-2xl font-semibold tracking-tight text-foreground">
          VJ<span className="text-gradient-gold">BIOFUEL</span>
        </Link>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`body-sm uppercase tracking-widest transition-colors duration-300 ${
                location.pathname === item.path 
                  ? 'text-primary' 
                  : 'text-muted-foreground hover:text-primary'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="relative w-10 h-10 rounded-sm flex items-center justify-center border border-border text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            <Sun className={`w-4 h-4 absolute transition-all duration-500 ${theme === 'light' ? 'opacity-100 rotate-0' : 'opacity-0 rotate-90'}`} />
            <Moon className={`w-4 h-4 absolute transition-all duration-500 ${theme === 'dark' ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-90'}`} />
          </button>

          <Link
            to="/contact"
            className="hidden md:inline-flex px-6 py-2.5 rounded-sm bg-primary text-primary-foreground body-sm uppercase tracking-widest hover:bg-gold-light transition-colors duration-300"
          >
            Partner With Us
          </Link>
        </div>
      </div>
    </nav>
  );
}
