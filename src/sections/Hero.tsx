import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';


gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bottleRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bottle = bottleRef.current;
    const title = titleRef.current;
    const tagline = taglineRef.current;
    const scrollIndicator = scrollIndicatorRef.current;

    if (!section || !bottle || !title || !tagline || !scrollIndicator) return;

    const ctx = gsap.context(() => {
      // Initial reveal animation
      const revealTl = gsap.timeline({ delay: 0.5 });

      revealTl
        .fromTo(bottle, 
          { opacity: 0, scale: 0.8, y: 50 },
          { opacity: 1, scale: 1, y: 0, duration: 1.5, ease: 'power3.out' }
        )
        .fromTo(title,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1, ease: 'power2.out' },
          '-=0.8'
        )
        .fromTo(tagline,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
          '-=0.5'
        )
        .fromTo(scrollIndicator,
          { opacity: 0 },
          { opacity: 1, duration: 0.5 },
          '-=0.3'
        );

      // Floating bottle animation
      gsap.to(bottle, {
        y: -15,
        duration: 3,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true
      });

      // Parallax on mouse move
      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        
        const xPercent = (clientX / innerWidth - 0.5) * 2;
        const yPercent = (clientY / innerHeight - 0.5) * 2;

        gsap.to(bottle, {
          rotateY: xPercent * 5,
          rotateX: -yPercent * 5,
          duration: 0.5,
          ease: 'power2.out'
        });
      };

      window.addEventListener('mousemove', handleMouseMove);

      // Scroll-triggered exit animation
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          gsap.set(bottle, {
            x: -progress * 300,
            opacity: 1 - progress * 0.8
          });
          gsap.set([title, tagline], {
            opacity: 1 - progress * 2
          });
        }
      });

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
      };
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-peak-black"
    >
      {/* Background gradient */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(13, 17, 23, 0.8) 0%, #0A0A0A 70%)'
        }}
      />

      {/* Spotlight behind bottle */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(184, 216, 232, 0.08) 0%, transparent 60%)'
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center">
        {/* Brand Title */}
        <h1 
          ref={titleRef}
          className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-[0.15em] text-peak-white mb-4 opacity-0"
        >
          PEAK
        </h1>

        {/* Bottle */}
        <div className="relative perspective-1000 my-8">
          <img
            ref={bottleRef}
            src="/bottle-distilled.png"
            alt="Peak Premium Water"
            className="w-48 sm:w-56 md:w-64 lg:w-72 h-auto object-contain opacity-0 preserve-3d drop-shadow-2xl"
          />
        </div>

        {/* Tagline */}
        <p 
          ref={taglineRef}
          className="font-serif text-xl sm:text-2xl md:text-3xl text-peak-offwhite/80 tracking-wide text-center opacity-0"
        >
          Purity you can taste. Function you can feel.
        </p>

        {/* Scroll Indicator */}
        <div 
          ref={scrollIndicatorRef}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-0"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-peak-offwhite/40">
            Scroll to discover
          </span>
          <div className="w-px h-12 bg-peak-offwhite/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-peak-teal animate-scroll-line" />
          </div>
        </div>
      </div>
    </section>
  );
}
