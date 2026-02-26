import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });
    tl.from(lineRef.current, { scaleX: 0, duration: 1.2, ease: 'power3.out' })
      .from(headlineRef.current, { y: 60, opacity: 0, duration: 1.2, ease: 'power3.out' }, '-=0.8')
      .from(subRef.current, { y: 30, opacity: 0, duration: 1, ease: 'power3.out' }, '-=0.6')
      .from(ctaRef.current, { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4');
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-start section-padding z-10"
    >
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background z-0" />

      <div className="relative z-10 max-w-4xl">
        <div ref={lineRef} className="line-gold w-24 mb-8 origin-left" />

        <h1 ref={headlineRef} className="heading-xl text-foreground mb-8">
          Transforming
          <br />
          <span className="text-gradient-gold">Waste Oil</span>
          <br />
          Into Energy
        </h1>

        <p ref={subRef} className="body-lg text-warm-dim max-w-xl mb-12">
          Industrial-grade oil recycling and sustainable biofuel production.
          Turning environmental liability into refined energy solutions.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4">
          <a
            href="#process"
            className="inline-flex items-center justify-center px-8 py-4 rounded-sm bg-primary text-primary-foreground font-display text-sm uppercase tracking-widest hover:bg-gold-light transition-all duration-500"
          >
            Discover Our Process
          </a>
          <a
            href="#impact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-sm border border-border text-foreground font-display text-sm uppercase tracking-widest hover:border-primary hover:text-primary transition-all duration-500"
          >
            View Impact
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <span className="body-sm text-muted-foreground uppercase tracking-widest">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-primary/60 to-transparent animate-pulse-slow" />
      </div>
    </section>
  );
}
