import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const galleryImages = [
  { id: 1, src: '/gallery-1.png', alt: 'Peak at cafe' },
  { id: 2, src: '/gallery-2.png', alt: 'Peak at gym' },
  { id: 3, src: '/gallery-3.png', alt: 'Peak at office' },
  { id: 4, src: '/gallery-4.png', alt: 'Peak at celebration' },
  { id: 5, src: '/gallery-5.png', alt: 'Peak during yoga' },
  { id: 6, src: '/gallery-6.png', alt: 'Peak in the city' }
];

const reviews = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Mumbai',
    rating: 5,
    text: "Finally, water that tastes like it should. The purity is unmatched. I've switched my entire family to Peak.",
    product: 'Distilled Purity'
  },
  {
    id: 2,
    name: 'Rahul Verma',
    location: 'Bangalore',
    rating: 5,
    text: "IGNITE is my morning ritual now. The ginger kick is perfect, and I feel energized without the crash.",
    product: 'IGNITE'
  },
  {
    id: 3,
    name: 'Ananya Patel',
    location: 'Delhi',
    rating: 5,
    text: "GLOW has transformed my skin in just 3 weeks. My colleagues keep asking what my secret is!",
    product: 'GLOW'
  },
  {
    id: 4,
    name: 'Karthik Iyer',
    location: 'Hyderabad',
    rating: 5,
    text: "As an athlete, SURGE is my go-to post-workout drink. Natural hydration without the artificial stuff.",
    product: 'SURGE'
  },
  {
    id: 5,
    name: 'Meera Reddy',
    location: 'Chennai',
    rating: 5,
    text: "RESTORE reminds me of my grandmother's nimbu pani, but elevated. The sabja seeds are genius!",
    product: 'RESTORE'
  },
  {
    id: 6,
    name: 'Arjun Malhotra',
    location: 'Pune',
    rating: 5,
    text: "Earth's Blueprint tastes like water from the Himalayas. You can feel the mineral difference.",
    product: "Earth's Blueprint"
  },
  {
    id: 7,
    name: 'Sneha Gupta',
    location: 'Kolkata',
    rating: 5,
    text: "Premium quality at an honest price. Peak understands that wellness shouldn't be a luxury.",
    product: 'Distilled Purity'
  },
  {
    id: 8,
    name: 'Vikram Rao',
    location: 'Ahmedabad',
    rating: 5,
    text: "The bottle design itself is a conversation starter. And the water inside? Absolutely pristine.",
    product: "Earth's Blueprint"
  }
];

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const reviewsRef = useRef<HTMLDivElement>(null);
  const reviewsTrackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const gallery = galleryRef.current;
    const reviewsContainer = reviewsRef.current;

    if (!section || !gallery || !reviewsContainer) return;

    const ctx = gsap.context(() => {
      // Gallery images animation
      const images = gallery.querySelectorAll('.gallery-item');
      gsap.fromTo(images,
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: gallery,
            start: 'top 75%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Reviews section animation
      gsap.fromTo(reviewsContainer,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: reviewsContainer,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  // Auto-scroll reviews
  useEffect(() => {
    const track = reviewsTrackRef.current;
    if (!track) return;

    let animationId: number;
    let scrollPosition = 0;
    const scrollSpeed = 0.5;

    const animate = () => {
      if (!isPaused && track) {
        scrollPosition += scrollSpeed;
        const maxScroll = track.scrollWidth - track.clientWidth;
        
        if (scrollPosition >= maxScroll) {
          scrollPosition = 0;
        }
        
        track.scrollLeft = scrollPosition;
      }
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, [isPaused]);

  const scrollReviews = (direction: 'left' | 'right') => {
    const track = reviewsTrackRef.current;
    if (!track) return;

    const scrollAmount = 400;
    track.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  };

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen w-full py-24 lg:py-32 bg-peak-black overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute top-0 right-0 w-1/2 h-full"
          style={{
            background: 'radial-gradient(ellipse at 100% 50%, rgba(0, 229, 195, 0.03) 0%, transparent 50%)'
          }}
        />
      </div>

      {/* Section Header */}
      <div className="section-padding mb-16 relative z-10">
        <span className="label-mono">The Experience</span>
        <h2 className="heading-lg text-peak-white mt-4">
          Peak in every moment
        </h2>
        <p className="body-lg text-peak-offwhite/60 mt-4 max-w-xl">
          From morning rituals to evening celebrations, Peak is there for every sip of life.
        </p>
      </div>

      {/* Gallery Grid */}
      <div 
        ref={galleryRef}
        className="section-padding mb-20"
      >
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6 max-w-6xl mx-auto">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className={`gallery-item relative overflow-hidden rounded-xl group ${
                index === 0 || index === 5 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <div className={`relative ${
                index === 0 || index === 5 ? 'aspect-square md:aspect-auto md:h-full' : 'aspect-[3/4]'
              }`}>
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-peak-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Hover Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <span className="font-mono text-xs uppercase tracking-wider text-peak-teal">
                    #PeakMoments
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews Section */}
      <div 
        ref={reviewsRef}
        className="relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Reviews Header */}
        <div className="section-padding mb-8 flex items-center justify-between">
          <div>
            <h3 className="font-serif text-2xl lg:text-3xl text-peak-white">
              What people are saying
            </h3>
            <p className="text-peak-offwhite/50 text-sm mt-1">
              From 500,000+ happy customers
            </p>
          </div>
          
          {/* Navigation Arrows */}
          <div className="hidden md:flex gap-2">
            <button
              onClick={() => scrollReviews('left')}
              className="w-10 h-10 rounded-full border border-peak-offwhite/20 flex items-center justify-center text-peak-offwhite/60 hover:text-peak-white hover:border-peak-teal/50 transition-all duration-300"
              aria-label="Scroll left"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scrollReviews('right')}
              className="w-10 h-10 rounded-full border border-peak-offwhite/20 flex items-center justify-center text-peak-offwhite/60 hover:text-peak-white hover:border-peak-teal/50 transition-all duration-300"
              aria-label="Scroll right"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Reviews Track */}
        <div 
          ref={reviewsTrackRef}
          className="flex gap-6 overflow-x-auto hide-scrollbar px-6 lg:px-16 pb-4"
          style={{ scrollBehavior: 'auto' }}
        >
          {reviews.map((review) => (
            <div
              key={review.id}
              className="flex-shrink-0 w-[320px] lg:w-[380px] glass-card rounded-xl p-6"
            >
              {/* Quote Icon */}
              <Quote size={24} className="text-peak-teal/40 mb-4" />
              
              {/* Review Text */}
              <p className="text-peak-offwhite/80 leading-relaxed mb-6">
                "{review.text}"
              </p>
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={14} className="text-peak-gold fill-peak-gold" />
                ))}
              </div>
              
              {/* Reviewer Info */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="block font-medium text-peak-white">{review.name}</span>
                  <span className="text-sm text-peak-offwhite/50">{review.location}</span>
                </div>
                <span className="font-mono text-xs uppercase tracking-wider text-peak-teal/70 px-3 py-1 rounded-full bg-peak-teal/10">
                  {review.product}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Fade Edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-peak-black to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-peak-black to-transparent pointer-events-none" />
      </div>
    </section>
  );
}
