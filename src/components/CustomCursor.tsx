import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export default function CustomCursor() {
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const [isTouch, setIsTouch] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Detect touch device
    const checkTouch = () => {
      setIsTouch(window.matchMedia('(pointer: coarse)').matches);
    };
    checkTouch();
    window.addEventListener('resize', checkTouch);

    return () => window.removeEventListener('resize', checkTouch);
  }, []);

  useEffect(() => {
    if (isTouch) return;

    const dot = cursorDotRef.current;
    const ring = cursorRingRef.current;
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let isActive = false;
    let inactivityTimeout: ReturnType<typeof setTimeout>;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) setIsVisible(true);

      // Reset inactivity timeout
      clearTimeout(inactivityTimeout);
      inactivityTimeout = setTimeout(() => {
        setIsVisible(false);
      }, 100);

      if (!isActive) {
        isActive = true;
        animate();
      }

      // Fast dot follow
      gsap.to(dot, {
        x: mouseX,
        y: mouseY,
        duration: 0.08,
        ease: 'power2.out'
      });
    };

    const animate = () => {
      if (!isActive) return;

      // Slower ring follow
      gsap.to(ring, {
        x: mouseX,
        y: mouseY,
        duration: 0.3,
        ease: 'power2.out'
      });

      requestAnimationFrame(animate);
    };

    // Handle hover states
    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    // Add hover effect for interactive elements
    const addHoverListeners = () => {
      const interactiveElements = document.querySelectorAll('a, button, [role="button"]');
      
      interactiveElements.forEach((el) => {
        el.addEventListener('mouseenter', () => {
          gsap.to(ring, {
            scale: 1.5,
            borderColor: 'rgba(0, 229, 195, 0.5)',
            duration: 0.2
          });
          gsap.to(dot, {
            scale: 0.5,
            duration: 0.2
          });
        });

        el.addEventListener('mouseleave', () => {
          gsap.to(ring, {
            scale: 1,
            borderColor: 'rgba(255, 255, 255, 0.3)',
            duration: 0.2
          });
          gsap.to(dot, {
            scale: 1,
            duration: 0.2
          });
        });
      });
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Add hover listeners after a short delay to ensure DOM is ready
    setTimeout(addHoverListeners, 1000);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      clearTimeout(inactivityTimeout);
      isActive = false;
    };
  }, [isTouch, isVisible]);

  // Don't render on touch devices
  if (isTouch) return null;

  return (
    <>
      {/* Cursor Dot */}
      <div
        ref={cursorDotRef}
        className={`fixed top-0 left-0 w-2 h-2 bg-peak-teal rounded-full pointer-events-none z-[9999] mix-blend-difference transition-opacity duration-200 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          transform: 'translate(-50%, -50%)'
        }}
      />
      
      {/* Cursor Ring */}
      <div
        ref={cursorRingRef}
        className={`fixed top-0 left-0 w-8 h-8 border border-peak-offwhite/30 rounded-full pointer-events-none z-[9998] transition-opacity duration-200 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          transform: 'translate(-50%, -50%)'
        }}
      />
    </>
  );
}
