import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function TransformationSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Parallax text reveal
    gsap.from(textRef.current, {
      y: 80,
      opacity: 0,
      duration: 1.5,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 60%',
        toggleActions: 'play none none none',
      },
    });

    // Color shift on scroll — from dark amber to clean gold
    gsap.to(sectionRef.current, {
      '--shift': 1,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    } as gsap.TweenVars);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[60vh] flex items-center justify-center section-padding z-10 overflow-hidden"
    >
      {/* Decorative flowing lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-[80%] h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent rotate-[-8deg]" />
        <div className="absolute top-1/2 -right-1/4 w-[80%] h-px bg-gradient-to-r from-transparent via-primary/15 to-transparent rotate-[5deg]" />
        <div className="absolute bottom-1/3 -left-1/4 w-[60%] h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent rotate-[-3deg]" />
      </div>

      <div ref={textRef} className="relative text-center max-w-4xl mx-auto">
        <span className="body-sm text-primary uppercase tracking-widest mb-6 block">
          The Transformation
        </span>
        <h2 className="heading-lg text-foreground mb-8">
          Dark, contaminated waste enters our systems.
          <br />
          <span className="text-gradient-gold">Pure, refined energy emerges.</span>
        </h2>
        <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
          Our proprietary multi-stage purification process transforms the most challenging
          industrial waste oils into premium-grade biofuel — reducing landfill burden and
          carbon footprint simultaneously.
        </p>
      </div>
    </section>
  );
}
