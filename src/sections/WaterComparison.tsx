import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const waterProducts = [
  {
    id: 'distilled',
    name: 'Distilled Purity',
    image: '/bottle-distilled.png',
    tds: '80-120 ppm',
    ph: '7.2',
    minerals: 'Calcium, Magnesium, Potassium',
    description: 'Triple-distilled, then infused with the minerals your body actually needs. Nothing more.',
    price: '₹25',
    size: '500ml',
    accent: 'ice',
    position: 'left'
  },
  {
    id: 'mineral',
    name: "Earth's Blueprint",
    image: '/bottle-mineral.png',
    tds: '250-350 ppm',
    ph: '7.8',
    minerals: 'Natural mineral springs',
    description: 'Untouched mineral composition from deep underground aquifers. The way water was meant to be.',
    price: '₹50',
    size: '500ml',
    accent: 'purple',
    position: 'right'
  }
];

export default function WaterComparison() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftBottleRef = useRef<HTMLDivElement>(null);
  const rightBottleRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const vsLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const leftBottle = leftBottleRef.current;
    const rightBottle = rightBottleRef.current;
    const leftCard = leftCardRef.current;
    const rightCard = rightCardRef.current;
    const vsLine = vsLineRef.current;

    if (!section || !leftBottle || !rightBottle || !leftCard || !rightCard || !vsLine) return;

    const ctx = gsap.context(() => {
      // Set initial states
      gsap.set(leftBottle, { x: '-50%', opacity: 0 });
      gsap.set(rightBottle, { x: '50%', opacity: 0 });
      gsap.set([leftCard, rightCard], { y: 50, opacity: 0 });
      gsap.set(vsLine, { scaleY: 0 });

      // Create scroll-triggered animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'center center',
          scrub: 1,
        }
      });

      tl.to(leftBottle, {
        x: '0%',
        opacity: 1,
        duration: 1,
        ease: 'power2.out'
      })
      .to(rightBottle, {
        x: '0%',
        opacity: 1,
        duration: 1,
        ease: 'power2.out'
      }, '<')
      .to(vsLine, {
        scaleY: 1,
        duration: 0.5,
        ease: 'power2.out'
      }, '-=0.5')
      .to([leftCard, rightCard], {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out'
      }, '-=0.3');

      // Floating animation for bottles
      gsap.to(leftBottle.querySelector('img'), {
        y: -10,
        duration: 2.5,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true
      });

      gsap.to(rightBottle.querySelector('img'), {
        y: -10,
        duration: 3,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: 0.5
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen w-full py-24 lg:py-32 bg-peak-black overflow-hidden"
    >
      {/* Section Label */}
      <div className="section-padding mb-16">
        <span className="label-mono">The Collection</span>
        <h2 className="heading-lg text-peak-white mt-4">
          Two waters.<br />Two philosophies.
        </h2>
      </div>

      {/* Products Grid */}
      <div className="section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {waterProducts.map((product, index) => (
            <div 
              key={product.id}
              className="relative flex flex-col items-center"
              ref={index === 0 ? leftBottleRef : rightBottleRef}
            >
              {/* Bottle */}
              <div className={`relative glow-spotlight ${product.accent === 'purple' ? 'glow-spotlight-purple' : ''} mb-8`}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-40 sm:w-48 md:w-56 h-auto object-contain drop-shadow-2xl"
                />
              </div>

              {/* Spec Card */}
              <div 
                ref={index === 0 ? leftCardRef : rightCardRef}
                className="glass-card rounded-xl p-6 sm:p-8 w-full max-w-md"
              >
                {/* Product Name */}
                <h3 className="font-serif text-2xl sm:text-3xl text-peak-white mb-2">
                  {product.name}
                </h3>

                {/* Specs */}
                <div className="grid grid-cols-3 gap-4 my-6 py-6 border-y border-peak-offwhite/10">
                  <div>
                    <span className="label-mono block mb-1">TDS</span>
                    <span className="font-mono text-sm text-peak-offwhite">{product.tds}</span>
                  </div>
                  <div>
                    <span className="label-mono block mb-1">pH</span>
                    <span className="font-mono text-sm text-peak-offwhite">{product.ph}</span>
                  </div>
                  <div>
                    <span className="label-mono block mb-1">Source</span>
                    <span className="font-mono text-sm text-peak-offwhite">{product.minerals}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="body-sm mb-6">
                  {product.description}
                </p>

                {/* Price */}
                <div className="flex items-baseline gap-2">
                  <span className={`font-serif text-3xl ${product.accent === 'gold' ? 'text-peak-gold' : 'text-peak-ice'}`}>
                    {product.price}
                  </span>
                  <span className="text-peak-offwhite/50 text-sm">/ {product.size}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* VS Line (desktop only) */}
        <div 
          ref={vsLineRef}
          className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-48 w-px bg-gradient-to-b from-transparent via-peak-offwhite/20 to-transparent origin-center"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-peak-black border border-peak-offwhite/20 flex items-center justify-center">
            <span className="font-mono text-xs text-peak-offwhite/50">VS</span>
          </div>
        </div>
      </div>

      {/* Why Different Link */}
      <div className="section-padding mt-16 text-center">
        <span className="label-mono text-peak-teal">Why we're different</span>
      </div>
    </section>
  );
}
