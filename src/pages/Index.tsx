import OilCanvas from '@/components/OilCanvas';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import TransformationSection from '@/components/TransformationSection';
import ProcessSection from '@/components/ProcessSection';
import ImpactSection from '@/components/ImpactSection';
import SustainabilitySection from '@/components/SustainabilitySection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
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
  );
};

export default Index;
