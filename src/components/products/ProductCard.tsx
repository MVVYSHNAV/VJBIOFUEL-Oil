import { Product } from '@/data/products';
import { ChevronRight, Droplets, CheckCircle2 } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="glass-card group relative p-8 transition-all duration-500 hover:border-primary/50 overflow-hidden">
      {/* Decorative gradient glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 rounded-full blur-3xl transition-all duration-500 group-hover:bg-primary/20" />
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div className="p-3 bg-primary/10 rounded-sm">
            <Droplets className="w-6 h-6 text-primary" />
          </div>
          <span className="body-xs uppercase tracking-widest text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full">
            {product.category}
          </span>
        </div>

        <h3 className="heading-md text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
          {product.name}
        </h3>
        <p className="body-sm text-primary/80 font-medium mb-4 tracking-wide uppercase">
          {product.tagline}
        </p>
        <p className="body-sm text-muted-foreground mb-8 leading-relaxed">
          {product.description}
        </p>

        <div className="space-y-6">
          <div>
            <h4 className="body-xs uppercase tracking-widest text-foreground font-semibold mb-4 flex items-center gap-2">
              <span className="w-4 h-px bg-primary" />
              Technical Specifications
            </h4>
            <div className="grid grid-cols-1 gap-3">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex justify-between items-center py-2 border-b border-border/50">
                  <span className="body-xs text-muted-foreground uppercase">{spec.label}</span>
                  <span className="body-sm text-foreground font-mono">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="body-xs uppercase tracking-widest text-foreground font-semibold mb-3">
              Key Applications
            </h4>
            <div className="flex flex-wrap gap-2">
              {product.applications.map((app) => (
                <div key={app} className="flex items-center gap-1.5 px-3 py-1 bg-secondary/30 rounded-full border border-border/50">
                  <CheckCircle2 className="w-3 h-3 text-primary" />
                  <span className="body-xs text-muted-foreground">{app}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <button className="mt-10 w-full flex items-center justify-center gap-2 px-6 py-4 rounded-sm bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300 group/btn">
          <span className="body-sm uppercase tracking-widest">Inquire Now</span>
          <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
        </button>
      </div>
    </div>
  );
}
