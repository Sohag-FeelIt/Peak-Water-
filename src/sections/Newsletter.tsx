import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, Twitter, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Newsletter() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;

    if (!section || !content) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(content,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => {
        setEmail('');
        setIsSubmitted(false);
      }, 3000);
    }
  };

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-[70vh] w-full py-24 lg:py-32 bg-peak-black overflow-hidden"
    >
      {/* Background gradient */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 100%, rgba(0, 229, 195, 0.05) 0%, transparent 50%)'
        }}
      />

      <div ref={contentRef} className="relative z-10 section-padding">
        <div className="max-w-3xl mx-auto text-center">
          {/* Headline */}
          <h2 className="heading-lg text-peak-white mb-6">
            Be first to taste purity.
          </h2>
          
          <p className="body-lg text-peak-offwhite/60 mb-12 max-w-xl mx-auto">
            Join the waitlist for early access, exclusive offers, and behind-the-scenes updates.
          </p>

          {/* Email Form */}
          <form onSubmit={handleSubmit} className="mb-16">
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <div className="flex-1 relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-transparent border-b-2 border-peak-offwhite/20 py-4 px-0 text-peak-white placeholder:text-peak-offwhite/40 focus:outline-none focus:border-peak-teal transition-colors"
                  required
                />
              </div>
              <button
                type="submit"
                className="group px-8 py-4 bg-peak-teal text-peak-black font-medium text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-peak-teal/90 transition-all duration-300"
              >
                {isSubmitted ? (
                  'Subscribed'
                ) : (
                  <>
                    Join Waitlist
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Social Links */}
          <div className="flex justify-center gap-6 mb-12">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full border border-peak-offwhite/20 flex items-center justify-center text-peak-offwhite/60 hover:text-peak-teal hover:border-peak-teal/50 transition-all duration-300"
            >
              <Instagram size={20} />
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full border border-peak-offwhite/20 flex items-center justify-center text-peak-offwhite/60 hover:text-peak-teal hover:border-peak-teal/50 transition-all duration-300"
            >
              <Twitter size={20} />
            </a>
          </div>

          {/* Launch Info */}
          <div className="font-mono text-xs uppercase tracking-widest text-peak-offwhite/40">
            Launching Q2 2026 | Made in India | FSSAI Licensed
          </div>
        </div>
      </div>
    </section>
  );
}
