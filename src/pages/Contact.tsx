import { useEffect } from 'react';
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import OilCanvas from "@/components/home/OilCanvas";
import LeadForm from "@/components/lead/LeadForm";
import { updateMetaTags } from "@/utils/seo";
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';

const Contact = () => {
  useEffect(() => {
    updateMetaTags(
      "Contact Us",
      "Get in touch with the VJBIOFUEL industrial team. Whether you're a potential fuel buyer or a waste oil partner, we're here to help."
    );
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <OilCanvas />
      <Navbar />
      
      <main className="relative z-10 pt-40 pb-32 section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Info */}
            <div>
              <div className="line-gold w-24 mb-8" />
              <h1 className="heading-xl text-foreground mb-8">
                Let's Build a 
                <br />
                <span className="text-gradient-gold">Sustainable Future</span>
              </h1>
              <p className="body-lg text-warm-dim mb-12 max-w-lg">
                Our global team is ready to provide technical advisory, logistics support, 
                and competitive pricing for your energy needs.
              </p>

              <div className="space-y-10">
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-secondary/30 rounded-full flex items-center justify-center border border-border/50">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="body-xs uppercase tracking-widest text-foreground font-semibold mb-1">Email</h4>
                    <p className="body-md text-muted-foreground">solutions@vjbiofuel.com</p>
                    <p className="body-xs text-primary/60 mt-1 uppercase tracking-wider">Industrial Support</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-secondary/30 rounded-full flex items-center justify-center border border-border/50">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="body-xs uppercase tracking-widest text-foreground font-semibold mb-1">Phone</h4>
                    <p className="body-md text-muted-foreground">+1 (800) VJ-BIOFUEL</p>
                    <p className="body-xs text-primary/60 mt-1 uppercase tracking-wider">Mon - Fri, 9am - 6pm EST</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-secondary/30 rounded-full flex items-center justify-center border border-border/50">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="body-xs uppercase tracking-widest text-foreground font-semibold mb-1">Global Headquarters</h4>
                    <p className="body-md text-muted-foreground">Industrial Hub 7, Energy District,</p>
                    <p className="body-md text-muted-foreground">Sustainable City, SC 44102</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-secondary/30 rounded-full flex items-center justify-center border border-border/50">
                    <MessageSquare className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="body-xs uppercase tracking-widest text-foreground font-semibold mb-1">Live Chat</h4>
                    <p className="body-md text-muted-foreground">Connect with an energy advisor</p>
                    <button className="body-xs text-primary mt-1 uppercase tracking-widest border-b border-primary hover:text-gold-light hover:border-gold-light transition-all">
                      Start Negotiation
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="relative">
              <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full" />
              <div className="relative z-10">
                <LeadForm />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
