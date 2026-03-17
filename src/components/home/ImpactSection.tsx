import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: '120M', unit: 'Litres', label: 'of waste oil recycled annually' },
  { value: '87%', unit: '', label: 'reduction in carbon emissions per litre' },
  { value: '2,400+', unit: '', label: 'industrial collection partners' },
  { value: '14', unit: 'Countries', label: 'across three continents' },
];

export default function ImpactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    statsRef.current.forEach((stat, i) => {
      gsap.from(stat, {
        y: 40,
        opacity: 0,
        duration: 1.2,
        delay: i * 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: stat,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    });
  }, []);

  return (
    <section id="impact" ref={sectionRef} className="relative section-padding z-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 max-w-2xl">
          <span className="body-sm text-primary uppercase tracking-widest mb-4 block">
            Our Impact
          </span>
          <h2 className="heading-lg text-foreground">
            Numbers That
            <span className="text-gradient-gold"> Define Change</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              ref={(el) => { if (el) statsRef.current[i] = el; }}
              className="relative"
            >
              <div className="line-gold w-12 mb-8" />
              <div className="font-display text-5xl md:text-6xl font-medium text-foreground mb-1 tracking-tight">
                {stat.value}
              </div>
              {stat.unit && (
                <span className="font-display text-lg text-primary uppercase tracking-widest">
                  {stat.unit}
                </span>
              )}
              <p className="body-sm text-muted-foreground mt-3">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
