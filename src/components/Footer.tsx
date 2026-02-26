export default function Footer() {
  return (
    <footer id="contact" className="relative section-padding z-10 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <span className="font-display text-2xl font-semibold tracking-tight text-foreground mb-4 block">
              VJ<span className="text-gradient-gold">BIOFUEL</span>
            </span>
            <p className="body-sm text-muted-foreground max-w-sm">
              Industrial oil recycling and sustainable biofuel production.
              Transforming waste into refined energy for a cleaner future.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display text-sm uppercase tracking-widest text-foreground mb-6">Company</h4>
            <ul className="space-y-3">
              {['About', 'Careers', 'Press', 'Partners'].map((item) => (
                <li key={item}>
                  <a href="#" className="body-sm text-muted-foreground hover:text-primary transition-colors duration-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm uppercase tracking-widest text-foreground mb-6">Contact</h4>
            <ul className="space-y-3">
              <li className="body-sm text-muted-foreground">info@vjbiofuel.com</li>
              <li className="body-sm text-muted-foreground">+1 (800) 555-0199</li>
              <li className="body-sm text-muted-foreground">Houston, TX</li>
            </ul>
          </div>
        </div>

        <div className="line-gold w-full mb-8 opacity-20" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="body-sm text-muted-foreground">
            © {new Date().getFullYear()} VJBIOFUEL. All rights reserved.
          </p>
          <div className="flex gap-8">
            {['Privacy', 'Terms', 'Cookies'].map((item) => (
              <a key={item} href="#" className="body-sm text-muted-foreground hover:text-primary transition-colors duration-300">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
