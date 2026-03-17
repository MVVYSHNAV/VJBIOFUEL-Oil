import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary/30 pt-20 pb-10 border-t border-border/50 section-padding relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
        <div className="lg:col-span-1">
          <Link to="/" className="font-display text-xl font-semibold tracking-tight text-foreground block mb-6">
            VJ<span className="text-gradient-gold">BIOFUEL</span>
          </Link>
          <p className="body-sm text-muted-foreground max-w-xs">
            Industrial innovation in sustainable oil recycling and biofuel production. 
            Leading the global transition to refined green energy.
          </p>
        </div>

        <div>
          <h4 className="body-xs uppercase tracking-widest text-foreground font-semibold mb-6">Navigation</h4>
          <ul className="space-y-4">
            {[
              { name: 'Home', path: '/' },
              { name: 'Products', path: '/products' },
              { name: 'Fuel Buyers', path: '/fuel-buyers' },
              { name: 'Contact', path: '/contact' }
            ].map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className="body-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="body-xs uppercase tracking-widest text-foreground font-semibold mb-6">Solutions</h4>
          <ul className="space-y-4 text-muted-foreground">
            {['Oil Recycling', 'LDO Supply', 'Biofuel Refinement', 'ESG Advisory'].map((item) => (
              <li key={item} className="body-sm hover:text-primary transition-colors cursor-default">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="body-xs uppercase tracking-widest text-foreground font-semibold mb-6">Contact</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-primary mt-1" />
              <span className="body-sm text-muted-foreground">solutions@vjbiofuel.com</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-primary mt-1" />
              <span className="body-sm text-muted-foreground">+1 (800) VJ-BIOFUEL</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-primary mt-1" />
              <span className="body-sm text-muted-foreground">Industrial Hub 7, Sustainable City</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-border/20 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="body-xs text-warm-dim">
          © {new Date().getFullYear()} VJBIOFUEL. All rights reserved.
        </p>
        <div className="flex gap-8">
          <a href="#" className="body-xs text-warm-dim hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="body-xs text-warm-dim hover:text-primary transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
