import { useEffect } from 'react';
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import OilCanvas from "@/components/home/OilCanvas";
import ProductCard from "@/components/products/ProductCard";
import { products } from "@/data/products";
import { updateMetaTags } from "@/utils/seo";

const Products = () => {
  useEffect(() => {
    updateMetaTags(
      "Our Products",
      "Explore VJBIOFUEL's range of high-quality Light Diesel Oil (LDO) and sustainable biofuels designed for global industrial standards."
    );
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <OilCanvas />
      <Navbar />
      
      <main className="relative z-10">
        {/* Header Section */}
        <section className="pt-40 pb-20 section-padding">
          <div className="max-w-7xl mx-auto">
            <div className="line-gold w-24 mb-8" />
            <h1 className="heading-xl text-foreground mb-8">
              Industrial <span className="text-gradient-gold">Solutions</span>
              <br />
              Refined for Performance
            </h1>
            <p className="body-lg text-warm-dim max-w-2xl">
              VJBIOFUEL provides high-performance energy solutions that meet stringent technical 
              specifications while prioritizing environmental responsibility. Our products are the 
              result of proprietary multi-stage purification processes.
            </p>
          </div>
        </section>

        {/* Products Grid */}
        <section className="pb-32 section-padding">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Quality Commitment Section */}
        <section className="py-24 bg-secondary/20 border-y border-border/50 section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="heading-md text-foreground mb-6">Uncompromising Quality Control</h2>
            <p className="body-md text-muted-foreground mb-10">
              Every batch of VJBIOFUEL product undergoes rigorous laboratory testing to ensure 
              consistent viscosity, flash point, and energy density. We are committed to supplying 
              fuel that exceeds industry standards for performance and reliability.
            </p>
            <div className="flex flex-wrap justify-center gap-8">
              <div className="flex flex-col items-center">
                <span className="font-display text-2xl text-primary font-medium mb-1">ISO 9001</span>
                <span className="body-xs uppercase tracking-widest text-muted-foreground">Quality Certified</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="font-display text-2xl text-primary font-medium mb-1">ISO 14001</span>
                <span className="body-xs uppercase tracking-widest text-muted-foreground">Eco Management</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="font-display text-2xl text-primary font-medium mb-1">ASTMD</span>
                <span className="body-xs uppercase tracking-widest text-muted-foreground">Standard Compliant</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Products;
