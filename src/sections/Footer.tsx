import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, CheckCircle, FileCheck, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: 'About', href: '#' },
  { label: 'Products', href: '#' },
  { label: 'Our Story', href: '#' },
  { label: 'Contact', href: '#' },
  { label: 'Privacy Policy', href: '#' }
];

const certifications = [
  { icon: Shield, label: 'FSSAI' },
  { icon: CheckCircle, label: 'BIS' },
  { icon: FileCheck, label: 'GST' },
  { icon: Award, label: 'Lab Tested' }
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(footer.querySelectorAll('.footer-item'),
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: {
            trigger: footer,
            start: 'top 90%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, footer);

    return () => ctx.revert();
  }, []);

  return (
    <footer 
      ref={footerRef}
      className="relative w-full py-16 lg:py-20 bg-peak-black border-t border-peak-offwhite/5"
    >
      <div className="section-padding">
        <div className="max-w-6xl mx-auto">
          {/* Logo */}
          <div className="footer-item flex justify-center mb-12">
            <svg 
              width="48" 
              height="48" 
              viewBox="0 0 80 80" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className="text-peak-teal"
            >
              <path 
                d="M40 5L40 75M40 5C25 15 15 30 15 45C15 60 25 70 40 75C55 70 65 60 65 45C65 30 55 15 40 5Z" 
                stroke="currentColor" 
                strokeWidth="2"
                fill="none"
              />
              <circle 
                cx="40" 
                cy="35" 
                r="6" 
                fill="currentColor"
              />
            </svg>
          </div>

          {/* Navigation */}
          <nav className="footer-item flex flex-wrap justify-center gap-6 lg:gap-10 mb-12">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-peak-offwhite/60 hover:text-peak-white transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Certifications */}
          <div className="footer-item flex flex-wrap justify-center gap-6 lg:gap-10 mb-12 py-8 border-y border-peak-offwhite/5">
            {certifications.map((cert) => {
              const Icon = cert.icon;
              return (
                <div 
                  key={cert.label}
                  className="flex items-center gap-2 text-peak-offwhite/40"
                >
                  <Icon size={16} strokeWidth={1.5} />
                  <span className="font-mono text-xs uppercase tracking-wider">
                    {cert.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Copyright */}
          <div className="footer-item text-center mb-8">
            <span className="text-sm text-peak-offwhite/40">
              © 2026 Peak. All rights reserved.
            </span>
          </div>

          {/* Tagline */}
          <div className="footer-item text-center">
            <span className="font-serif text-lg text-peak-offwhite/30 italic">
              Consistency is the ritual. Ritual is Peak.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
