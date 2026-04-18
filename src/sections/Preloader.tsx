import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const curtainLeftRef = useRef<HTMLDivElement>(null);
  const curtainRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(progressInterval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      // Reveal animation
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        }
      });

      tl.to([logoRef.current, progressRef.current], {
        opacity: 0,
        y: -20,
        duration: 0.5,
        ease: 'power2.inOut'
      })
      .to(curtainLeftRef.current, {
        x: '-100%',
        duration: 1.2,
        ease: 'power4.inOut'
      }, '-=0.2')
      .to(curtainRightRef.current, {
        x: '100%',
        duration: 1.2,
        ease: 'power4.inOut'
      }, '<');
    }
  }, [progress, onComplete]);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[100] flex items-center justify-center"
    >
      {/* Curtain Left */}
      <div 
        ref={curtainLeftRef}
        className="absolute inset-y-0 left-0 w-1/2 bg-peak-black z-10"
      />
      
      {/* Curtain Right */}
      <div 
        ref={curtainRightRef}
        className="absolute inset-y-0 right-0 w-1/2 bg-peak-black z-10"
      />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center">
        {/* Logo Mark */}
        <div 
          ref={logoRef}
          className="mb-12 animate-pulse"
        >
          <svg 
            width="80" 
            height="80" 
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
              className="drop-shadow-[0_0_20px_rgba(0,229,195,0.5)]"
            />
            <circle 
              cx="40" 
              cy="35" 
              r="8" 
              fill="currentColor"
              className="drop-shadow-[0_0_15px_rgba(0,229,195,0.8)]"
            />
          </svg>
        </div>

        {/* Brand Name */}
        <div className="font-serif text-3xl tracking-[0.3em] text-peak-white mb-16">
          PEAK
        </div>

        {/* Progress Counter */}
        <div 
          ref={progressRef}
          className="font-mono text-sm tracking-widest text-peak-offwhite/60"
        >
          {progress}%
        </div>
      </div>
    </div>
  );
}
