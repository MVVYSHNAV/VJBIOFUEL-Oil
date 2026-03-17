import { useEffect } from 'react';
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import OilCanvas from "@/components/home/OilCanvas";
import LeadForm from "@/components/lead/LeadForm";
import { updateMetaTags } from "@/utils/seo";
import { ShieldCheck, BarChart3, Globe2, Zap } from 'lucide-react';

const FuelBuyers = () => {
  useEffect(() => {
    updateMetaTags(
      "Bulk Fuel Solutions for Industrial Buyers",
      "VJBIOFUEL offers high-performance LDO and sustainable biofuels for large-scale industrial buyers. Get technical specifications and bulk pricing today."
    );
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <OilCanvas />
      <Navbar />
      
      <main className="relative z-10">
        {/* Sales Hero */}
        <section className="pt-40 pb-20 section-padding">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1">
              <div className="line-gold w-24 mb-8" />
              <h1 className="heading-xl text-foreground mb-8">
                Fuelling Global
                <br />
                <span className="text-gradient-gold">Industrial Growth</span>
              </h1>
              <p className="body-lg text-warm-dim mb-12 max-w-xl">
                Premium LDO and Biofuel solutions delivered with industrial reliability. 
                We partner with procurement teams worldwide to reduce carbon footprint 
                without compromising on energy output.
              </p>
              
              <div className="grid grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-primary">
                    <ShieldCheck className="w-5 h-5" />
                    <span className="body-xs uppercase tracking-widest font-bold">Guaranteed Purity</span>
                  </div>
                  <p className="body-xs text-muted-foreground">Certified multi-stage filtration process.</p>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-primary">
                    <BarChart3 className="w-5 h-5" />
                    <span className="body-xs uppercase tracking-widest font-bold">Cost Efficient</span>
                  </div>
                  <p className="body-xs text-muted-foreground">Competitive pricing for bulk industrial volume.</p>
                </div>
              </div>
            </div>
            
            <div className="flex-1 w-full lg:max-w-xl">
              <LeadForm />
            </div>
          </div>
        </section>

        {/* Global reach & capacity */}
        <section className="py-24 bg-secondary/10 border-y border-border/50 section-padding">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center">
                <div className="flex justify-center mb-6">
                  <Globe2 className="w-10 h-10 text-primary/60" />
                </div>
                <h3 className="heading-sm text-foreground mb-4">Global Logistics</h3>
                <p className="body-sm text-muted-foreground">
                  Streamlined supply chain management across 14 countries ensuring 
                  just-in-time delivery for industrial facilities.
                </p>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-6">
                  <Zap className="w-10 h-10 text-primary/60" />
                </div>
                <h3 className="heading-sm text-foreground mb-4">Refining Capacity</h3>
                <p className="body-sm text-muted-foreground">
                  High-volume production facility processing over 120M litres 
                  annually with proprietary purification technology.
                </p>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-6">
                  <ShieldCheck className="w-10 h-10 text-primary/60" />
                </div>
                <h3 className="heading-sm text-foreground mb-4">ESG Compliance</h3>
                <p className="body-sm text-muted-foreground">
                  Helping industrial partners meet their sustainability goals 
                  with traceable carbon emission reduction metrics.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Authority Table */}
        <section className="py-32 section-padding bg-background/50">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="heading-lg text-foreground mb-6">Standard Supply Specifications</h2>
              <p className="body-md text-muted-foreground">Consistency is the foundation of industrial trust.</p>
            </div>
            
            <div className="glass-card overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-secondary/30">
                    <th className="px-6 py-4 body-xs uppercase tracking-widest text-foreground font-bold">Characteristic</th>
                    <th className="px-6 py-4 body-xs uppercase tracking-widest text-foreground font-bold">Unit</th>
                    <th className="px-6 py-4 body-xs uppercase tracking-widest text-foreground font-bold">VJ LDO Standard</th>
                    <th className="px-6 py-4 body-xs uppercase tracking-widest text-foreground font-bold">VJ Biofuel Standard</th>
                  </tr>
                </thead>
                <tbody className="body-sm text-muted-foreground">
                  <tr className="border-b border-border/30">
                    <td className="px-6 py-4 text-foreground">Specific Gravity @ 15°C</td>
                    <td className="px-6 py-4">g/cc</td>
                    <td className="px-6 py-4 italic">0.82 - 0.88</td>
                    <td className="px-6 py-4 italic">0.86 - 0.90</td>
                  </tr>
                  <tr className="border-b border-border/30 bg-secondary/10">
                    <td className="px-6 py-4 text-foreground">Gross Calorific Value</td>
                    <td className="px-6 py-4">kcal/kg</td>
                    <td className="px-6 py-4 italic">10,200 - 10,700</td>
                    <td className="px-6 py-4 italic">9,500 - 10,200</td>
                  </tr>
                  <tr className="border-b border-border/30">
                    <td className="px-6 py-4 text-foreground">Sulfur Content</td>
                    <td className="px-6 py-4">% wt.</td>
                    <td className="px-6 py-4 italic">&lt; 1.5%</td>
                    <td className="px-6 py-4 italic">&lt; 0.05%</td>
                  </tr>
                  <tr className="border-b border-border/30 bg-secondary/10">
                    <td className="px-6 py-4 text-foreground">Sediment</td>
                    <td className="px-6 py-4">% wt.</td>
                    <td className="px-6 py-4 italic">&lt; 0.1%</td>
                    <td className="px-6 py-4 italic">&lt; 0.02%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="body-xs text-center mt-8 text-warm-dim">*Detailed laboratory reports available upon request via the inquiry form above.</p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default FuelBuyers;
