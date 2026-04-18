import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const values = [
  {
    title: 'Purity',
    description: 'Every batch is lab-tested. Every bottle is traceable.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="text-peak-black">
        <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M16 8V16L22 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    title: 'Function',
    description: 'Every ingredient earns its place. No fillers. No compromises.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="text-peak-black">
        <path d="M16 4L20 12L28 16L20 20L16 28L12 20L4 16L12 12L16 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    title: 'Access',
    description: "Premium doesn't mean expensive. Starting at ₹25.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="text-peak-black">
        <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M12 16C12 13.7909 13.7909 12 16 12C18.2091 12 20 13.7909 20 16C20 18.2091 18.2091 20 16 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M16 24V25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    )
  }
];

const pressLogos = [
  'Forbes', 'Inc.', 'TechCrunch', 'YourStory', 'Entrepreneur'
];

export default function BrandStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const pressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const quote = quoteRef.current;
    const valuesContainer = valuesRef.current;
    const press = pressRef.current;

    if (!section || !quote || !valuesContainer || !press) return;

    const ctx = gsap.context(() => {
      // Quote animation
      gsap.fromTo(quote,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: quote,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Values animation
      const valueCards = valuesContainer.querySelectorAll('.value-card');
      gsap.fromTo(valueCards,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: valuesContainer,
            start: 'top 75%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Press logos animation
      const logos = press.querySelectorAll('.press-logo');
      gsap.fromTo(logos,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          scrollTrigger: {
            trigger: press,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen w-full py-24 lg:py-32"
      style={{ backgroundColor: '#E8E4DE' }}
    >
      {/* Content */}
      <div className="section-padding max-w-6xl mx-auto">
        {/* Quote */}
        <div ref={quoteRef} className="text-center mb-20">
          <blockquote className="font-serif text-3xl sm:text-4xl lg:text-5xl text-peak-black leading-tight max-w-4xl mx-auto">
            "We don't sell water. We sell what water should have always been."
          </blockquote>
          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-peak-black/10 flex items-center justify-center">
              <span className="font-serif text-lg text-peak-black">S</span>
            </div>
            <div className="text-left">
              <span className="block font-medium text-peak-black">Sohag</span>
              <span className="text-sm text-peak-black/60">Founder</span>
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div ref={valuesRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {values.map((value) => (
            <div 
              key={value.title}
              className="value-card p-8 bg-white/50 rounded-xl border border-peak-black/5"
            >
              <div className="mb-6">{value.icon}</div>
              <h3 className="font-serif text-2xl text-peak-black mb-3">
                {value.title}
              </h3>
              <p className="text-peak-black/70 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>

        {/* Press Bar */}
        <div ref={pressRef} className="text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-peak-black/40 block mb-8">
            As featured in
          </span>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-12">
            {pressLogos.map((logo) => (
              <span 
                key={logo}
                className="press-logo font-serif text-xl lg:text-2xl text-peak-black/30 hover:text-peak-black/60 transition-colors cursor-default"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
