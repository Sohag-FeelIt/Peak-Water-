import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const drinks = [
  {
    id: 'ignite',
    name: 'IGNITE',
    tagline: 'Wake up your gut.',
    description: 'A fiery blend of raw ginger, cooling mint, and fresh lemon. Kickstarts digestion, boosts metabolism, and tastes like intention.',
    ingredients: ['Ginger', 'Mint', 'Lemon'],
    benefits: ['Digestion', 'Metabolism', 'Immunity'],
    price: '₹55',
    color: '#C9A227',
    bgGradient: 'from-amber-900/20 via-peak-black to-peak-black',
    image: '/bottle-ignite.png'
  },
  {
    id: 'glow',
    name: 'GLOW',
    tagline: 'Your skin drinks first.',
    description: 'Cucumber calm meets green apple brightness, anchored by ginger\'s warmth. A daily detox ritual that shows on your face.',
    ingredients: ['Cucumber', 'Green Apple', 'Ginger'],
    benefits: ['Clear Skin', 'Detox', 'Antioxidants'],
    price: '₹60',
    color: '#7CB342',
    bgGradient: 'from-green-900/20 via-peak-black to-peak-black',
    image: '/bottle-glow.png'
  },
  {
    id: 'restore',
    name: 'RESTORE',
    tagline: 'Ancient Ayurveda, bottled.',
    description: 'Sabja seeds swell with omega-3s, rock salt replenishes electrolytes, mint cools from within. This is hydration with 5,000 years of wisdom.',
    ingredients: ['Sabja Seeds', 'Lemon', 'Rock Salt', 'Mint'],
    benefits: ['Electrolytes', 'Omega-3', 'Cooling'],
    price: '₹50',
    color: '#2E7D52',
    bgGradient: 'from-emerald-900/20 via-peak-black to-peak-black',
    image: '/bottle-restore.png'
  },
  {
    id: 'surge',
    name: 'SURGE',
    tagline: "Nature's sports drink.",
    description: "92% water, 100% watermelon. L-citrulline for blood flow, natural sugars for instant energy, and electrolytes you don't need a lab to pronounce.",
    ingredients: ['Watermelon'],
    benefits: ['Hydration', 'Energy', 'Recovery'],
    price: '₹50',
    color: '#E85D4E',
    bgGradient: 'from-red-900/20 via-peak-black to-peak-black',
    image: '/bottle-surge.png'
  }
];

export default function FruitDrinks() {
  const sectionRef = useRef<HTMLElement>(null);
  const transitionRef = useRef<HTMLDivElement>(null);
  const drinkRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const transition = transitionRef.current;
    const drinkSections = drinkRefs.current;

    if (!section || !transition || drinkSections.length === 0) return;

    const ctx = gsap.context(() => {
      // Transition text animation
      gsap.fromTo(transition,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: transition,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 1
          }
        }
      );

      // Each drink section animation
      drinkSections.forEach((drinkSection, index) => {
        const bottle = drinkSection.querySelector('.bottle-image');
        const content = drinkSection.querySelector('.drink-content');
        const ingredients = drinkSection.querySelectorAll('.ingredient-item');

        // Set initial states
        gsap.set(bottle, { 
          opacity: 0, 
          x: index % 2 === 0 ? -100 : 100,
          rotateY: index % 2 === 0 ? -15 : 15
        });
        gsap.set(content, { opacity: 0, y: 50 });
        gsap.set(ingredients, { opacity: 0, y: 20, scale: 0.8 });

        // Create entrance animation
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: drinkSection,
            start: 'top 70%',
            end: 'top 30%',
            scrub: 1,
          }
        });

        tl.to(bottle, {
          opacity: 1,
          x: 0,
          rotateY: 0,
          duration: 1,
          ease: 'power2.out'
        })
        .to(content, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out'
        }, '-=0.6')
        .to(ingredients, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'back.out(1.7)'
        }, '-=0.4');

        // Floating bottle animation
        gsap.to(bottle, {
          y: -12,
          duration: 3 + index * 0.3,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-peak-black">
      {/* Transition Text */}
      <div 
        ref={transitionRef}
        className="min-h-[50vh] flex items-center justify-center section-padding"
      >
        <h2 className="heading-lg text-center text-peak-white">
          Hydration was just<br />the beginning.
        </h2>
      </div>

      {/* Drink Sections */}
      {drinks.map((drink, index) => (
        <div
          key={drink.id}
          ref={el => { if (el) drinkRefs.current[index] = el; }}
          className={`min-h-screen flex items-center section-padding py-24 bg-gradient-to-br ${drink.bgGradient}`}
        >
          <div className={`w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
            index % 2 === 1 ? 'lg:flex-row-reverse' : ''
          }`}>
            {/* Bottle Image */}
            <div className={`relative flex justify-center ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
              <div 
                className="bottle-image relative perspective-1000"
                style={{
                  filter: `drop-shadow(0 0 60px ${drink.color}20)`
                }}
              >
                <img
                  src={drink.image}
                  alt={drink.name}
                  className="w-56 sm:w-64 md:w-72 lg:w-80 h-auto object-contain preserve-3d"
                />
                {/* Glow effect */}
                <div 
                  className="absolute inset-0 -z-10 blur-3xl opacity-30"
                  style={{ background: drink.color }}
                />
              </div>
            </div>

            {/* Content */}
            <div className={`drink-content ${index % 2 === 1 ? 'lg:order-1 lg:text-right' : ''}`}>
              {/* Drink Name */}
              <div className="mb-6">
                <span 
                  className="font-mono text-xs uppercase tracking-widest mb-2 block"
                  style={{ color: drink.color }}
                >
                  Functional Drink
                </span>
                <h3 
                  className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light"
                  style={{ color: drink.color }}
                >
                  {drink.name}
                </h3>
                <p className="font-serif text-xl sm:text-2xl text-peak-offwhite/80 mt-2">
                  {drink.tagline}
                </p>
              </div>

              {/* Description */}
              <p className="body-lg text-peak-offwhite/70 mb-8 max-w-md">
                {drink.description}
              </p>

              {/* Ingredients */}
              <div className={`mb-8 flex flex-wrap gap-3 ${index % 2 === 1 ? 'lg:justify-end' : ''}`}>
                {drink.ingredients.map((ingredient) => (
                  <span
                    key={ingredient}
                    className="ingredient-item px-4 py-2 rounded-full text-sm border"
                    style={{ 
                      borderColor: `${drink.color}40`,
                      color: drink.color 
                    }}
                  >
                    {ingredient}
                  </span>
                ))}
              </div>

              {/* Benefits */}
              <div className={`flex flex-wrap gap-4 mb-8 ${index % 2 === 1 ? 'lg:justify-end' : ''}`}>
                {drink.benefits.map((benefit) => (
                  <span 
                    key={benefit}
                    className="font-mono text-xs uppercase tracking-wider text-peak-offwhite/50"
                  >
                    {benefit}
                  </span>
                ))}
              </div>

              {/* Price */}
              <div className={`flex items-baseline gap-2 ${index % 2 === 1 ? 'lg:justify-end' : ''}`}>
                <span 
                  className="font-serif text-4xl"
                  style={{ color: drink.color }}
                >
                  {drink.price}
                </span>
                <span className="text-peak-offwhite/50 text-sm">/ 500ml</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
