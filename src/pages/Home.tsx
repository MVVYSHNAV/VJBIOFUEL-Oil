import { useEffect } from 'react';
import OilCanvas from '@/components/home/OilCanvas';
import Navbar from '@/components/layout/Navbar';
import HeroSection from '@/components/home/HeroSection';
import TransformationSection from '@/components/home/TransformationSection';
import ProcessSection from '@/components/home/ProcessSection';
import ImpactSection from '@/components/home/ImpactSection';
import SustainabilitySection from '@/components/home/SustainabilitySection';
import Footer from '@/components/layout/Footer';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import { updateMetaTags } from '@/utils/seo';

const Home = () => {
  useEffect(() => {
    updateMetaTags(
      "VJ Biofuel — Sustainable Oil Recycling & Refined Energy",
      "VJBIOFUEL transforms waste oil into premium, industrial-grade biofuel and Light Diesel Oil (LDO). Discover our proprietary purification process and impact."
    );
  }, []);
  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-background overflow-x-hidden">
        <OilCanvas />
        <Navbar />
        <HeroSection />
        <TransformationSection />
        <ProcessSection />
        <ImpactSection />
        <SustainabilitySection />
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default Home;
