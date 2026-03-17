import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Droplets, Filter, Fuel, Recycle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    icon: Droplets,
    title: 'Collect',
    description: 'Used cooking oil and industrial waste oils gathered from partner networks across the supply chain.',
    number: '01',
  },
  {
    icon: Filter,
    title: 'Filter',
    description: 'Multi-stage filtration removes contaminants, sediment, and water through precision engineering.',
    number: '02',
  },
  {
    icon: Fuel,
    title: 'Refine',
    description: 'Transesterification converts purified oil into high-grade biodiesel meeting EN 14214 standards.',
    number: '03',
  },
  {
    icon: Recycle,
    title: 'Reuse',
    description: 'Clean biofuel distributed to transport fleets, industrial generators, and energy infrastructure.',
    number: '04',
  },
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate the pipeline line
    gsap.from(lineRef.current, {
      scaleX: 0,
      duration: 2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
        end: 'bottom 50%',
        scrub: 1,
      },
    });

    // Animate cards
    cardsRef.current.forEach((card, i) => {
      gsap.from(card, {
        y: 60,
        opacity: 0,
        duration: 1,
        delay: i * 0.15,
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
    <section id="process" ref={sectionRef} className="relative section-padding z-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <span className="body-sm text-primary uppercase tracking-widest mb-4 block">
            Our Process
          </span>
          <h2 className="heading-lg text-foreground">
            From Waste to
            <span className="text-gradient-gold"> Refined Energy</span>
          </h2>
        </div>

        {/* Pipeline line */}
        <div className="relative">
          <div
            ref={lineRef}
            className="hidden lg:block absolute top-1/2 left-0 right-0 h-px origin-left"
            style={{ background: 'var(--gradient-gold)' }}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  ref={(el) => { if (el) cardsRef.current[i] = el; }}
                  className="glass-card rounded-lg p-8 relative group"
                >
                  {/* Step number */}
                  <span className="font-display text-6xl font-bold text-primary/10 absolute top-4 right-6">
                    {step.number}
                  </span>

                  {/* Gold dot on pipeline */}
                  <div className="hidden lg:flex absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full border-2 border-primary bg-background items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>

                  <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-500">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>

                  <h3 className="heading-md text-foreground mb-3">{step.title}</h3>
                  <p className="body-sm text-muted-foreground">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
