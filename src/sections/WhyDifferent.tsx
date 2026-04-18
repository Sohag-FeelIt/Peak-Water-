import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Droplets, Shield, FlaskConical, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const differentiators = [
  {
    number: '01',
    title: '10-step purification',
    description: 'Reverse osmosis, UV treatment, and micro-filtration ensure absolute purity in every drop.',
    icon: Droplets,
    accent: 'text-peak-ice'
  },
  {
    number: '02',
    title: 'No plastic taste',
    description: 'Premium food-grade PET with BPA-free certification. Taste only water, nothing else.',
    icon: Shield,
    accent: 'text-peak-teal'
  },
  {
    number: '03',
    title: 'Lab-tested every batch',
    description: 'NABL-accredited lab reports. FSSAI certified. Full traceability from source to bottle.',
    icon: FlaskConical,
    accent: 'text-peak-gold'
  },
  {
    number: '04',
    title: 'Designed for Indian bodies',
    description: 'Mineral balance formulated for tropical climate hydration. Electrolytes that work in heat.',
    icon: Heart,
    accent: 'text-peak-coral'
  }
];

export default function WhyDifferent() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;
    const cards = cardsRef.current;

    if (!section || !container || cards.length === 0) return;

    const ctx = gsap.context(() => {
      // Set initial states
      cards.forEach((card, index) => {
        gsap.set(card, {
          opacity: index === 0 ? 1 : 0,
          y: index === 0 ? 0 : 30,
          scale: index === 0 ? 1 : 0.95
        });
      });

      // Create scroll-triggered card reveals
      cards.forEach((card, index) => {
        if (index === 0) return;

        ScrollTrigger.create({
          trigger: section,
          start: `${20 + index * 20}% center`,
          end: `${25 + index * 20}% center`,
          scrub: 0.5,
          onEnter: () => {
            gsap.to(cards[index - 1], {
              opacity: 0,
              y: -30,
              scale: 0.95,
              duration: 0.5
            });
            gsap.to(card, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.5
            });
          },
          onLeaveBack: () => {
            gsap.to(card, {
              opacity: 0,
              y: 30,
              scale: 0.95,
              duration: 0.5
            });
            gsap.to(cards[index - 1], {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.5
            });
          }
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-[300vh] w-full bg-peak-black"
      style={{
        background: 'linear-gradient(180deg, #0A0A0A 0%, #0D1117 50%, #0A0A0A 100%)'
      }}
    >
      {/* Sticky Container */}
      <div 
        ref={containerRef}
        className="sticky top-0 h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background Number */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="font-serif text-[40vw] font-light text-peak-offwhite/[0.02]">
            04
          </span>
        </div>

        {/* Section Header */}
        <div className="absolute top-24 left-0 right-0 section-padding">
          <span className="label-mono">The Difference</span>
          <h2 className="heading-md text-peak-white mt-4">
            Why we're different
          </h2>
        </div>

        {/* Cards Container */}
        <div className="relative w-full max-w-4xl mx-auto section-padding pt-32">
          {differentiators.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.number}
                ref={el => { if (el) cardsRef.current[index] = el; }}
                className="absolute inset-0 flex flex-col items-center text-center pt-16"
              >
                {/* Large Number */}
                <div className="relative mb-8">
                  <span className={`font-serif text-8xl sm:text-9xl font-light ${item.accent} opacity-20`}>
                    {item.number}
                  </span>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <Icon 
                      size={48} 
                      strokeWidth={1}
                      className={`${item.accent}`}
                    />
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-serif text-3xl sm:text-4xl text-peak-white mb-4">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="body-lg text-peak-offwhite/70 max-w-lg">
                  {item.description}
                </p>

                {/* Progress Dots */}
                <div className="flex gap-2 mt-12">
                  {differentiators.map((_, dotIndex) => (
                    <div
                      key={dotIndex}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        dotIndex === index 
                          ? 'bg-peak-teal w-6' 
                          : 'bg-peak-offwhite/20'
                      }`}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Side Numbers */}
        <div className="absolute left-8 lg:left-16 top-1/2 -translate-y-1/2 hidden sm:flex flex-col gap-8">
          {differentiators.map((item, index) => (
            <span 
              key={item.number}
              className={`font-serif text-2xl transition-colors duration-300 ${
                index === 0 ? 'text-peak-offwhite' : 'text-peak-offwhite/20'
              }`}
            >
              {item.number}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
