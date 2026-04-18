import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavigationProps {
  visible: boolean;
}

const navItems = [
  { label: 'Water', href: '#water' },
  { label: 'Drinks', href: '#drinks' },
  { label: 'Story', href: '#story' },
  { label: 'Contact', href: '#contact' }
];

export default function Navigation({ visible }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      {/* Main Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          visible 
            ? 'translate-y-0 opacity-100' 
            : '-translate-y-full opacity-0'
        }`}
      >
        <div 
          className={`transition-all duration-300 ${
            scrolled 
              ? 'bg-peak-black/80 backdrop-blur-xl border-b border-peak-offwhite/5' 
              : 'bg-transparent'
          }`}
        >
          <div className="section-padding py-4 lg:py-5">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <a href="#" className="flex items-center gap-3">
                <svg 
                  width="32" 
                  height="32" 
                  viewBox="0 0 80 80" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-peak-teal"
                >
                  <path 
                    d="M40 5L40 75M40 5C25 15 15 30 15 45C15 60 25 70 40 75C55 70 65 60 65 45C65 30 55 15 40 5Z" 
                    stroke="currentColor" 
                    strokeWidth="2.5"
                    fill="none"
                  />
                  <circle 
                    cx="40" 
                    cy="35" 
                    r="5" 
                    fill="currentColor"
                  />
                </svg>
                <span className="font-serif text-xl tracking-[0.2em] text-peak-white">
                  PEAK
                </span>
              </a>

              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center gap-10">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="text-sm text-peak-offwhite/70 hover:text-peak-white transition-colors duration-300"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              {/* CTA Button */}
              <div className="hidden lg:block">
                <a 
                  href="#waitlist"
                  className="px-6 py-2.5 border border-peak-teal/50 text-peak-teal text-sm hover:bg-peak-teal hover:text-peak-black transition-all duration-300"
                >
                  Join Waitlist
                </a>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(true)}
                className="lg:hidden w-10 h-10 flex items-center justify-center text-peak-white"
                aria-label="Open menu"
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-[60] lg:hidden transition-all duration-500 ${
          isOpen 
            ? 'opacity-100 pointer-events-auto' 
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-peak-black/95 backdrop-blur-xl"
          onClick={() => setIsOpen(false)}
        />

        {/* Menu Content */}
        <div className="relative h-full flex flex-col">
          {/* Header */}
          <div className="section-padding py-4 flex items-center justify-between">
            <span className="font-serif text-xl tracking-[0.2em] text-peak-white">
              PEAK
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="w-10 h-10 flex items-center justify-center text-peak-white"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 flex flex-col items-center justify-center gap-8">
            {navItems.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="font-serif text-3xl text-peak-white hover:text-peak-teal transition-colors duration-300"
                style={{
                  transitionDelay: isOpen ? `${index * 50}ms` : '0ms'
                }}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Footer */}
          <div className="section-padding py-8 text-center">
            <a 
              href="#waitlist"
              onClick={() => setIsOpen(false)}
              className="inline-block px-8 py-4 bg-peak-teal text-peak-black font-medium"
            >
              Join Waitlist
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
