import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Leaf, ShieldCheck, Globe } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  {
    icon: Leaf,
    title: 'Circular Economy',
    description:
      'Every litre of waste oil we recover prevents soil and water contamination while generating clean energy for communities.',
  },
  {
    icon: ShieldCheck,
    title: 'ISO Certified',
    description:
      'Our facilities meet ISO 14001 environmental management standards, ensuring responsible operations at every stage.',
  },
  {
    icon: Globe,
    title: 'Net Zero by 2030',
    description:
      'Committed to carbon neutrality across all operations, supply chain, and distribution networks within the decade.',
  },
];

export default function SustainabilitySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    cardsRef.current.forEach((card, i) => {
      gsap.from(card, {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: i * 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    });
  }, []);

  return (
    <section id="sustainability" ref={sectionRef} className="relative section-padding z-10">
      {/* Subtle green accent overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-eco/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <div className="mb-20 max-w-2xl">
          <span className="body-sm text-eco uppercase tracking-widest mb-4 block">
            Sustainability
          </span>
          <h2 className="heading-lg text-foreground">
            Responsibility at
            <br />
            <span className="text-eco">Industrial Scale</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                ref={(el) => { if (el) cardsRef.current[i] = el; }}
                className="glass-card rounded-lg p-10 group hover:border-eco/20"
              >
                <div className="w-12 h-12 rounded-sm bg-eco/10 flex items-center justify-center mb-8 group-hover:bg-eco/20 transition-colors duration-500">
                  <Icon className="w-6 h-6 text-eco" />
                </div>
                <h3 className="heading-md text-foreground mb-4">{pillar.title}</h3>
                <p className="body-sm text-muted-foreground leading-relaxed">{pillar.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
