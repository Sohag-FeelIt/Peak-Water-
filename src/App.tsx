import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';

// Import sections
import Preloader from './sections/Preloader';
import Hero from './sections/Hero';
import WaterComparison from './sections/WaterComparison';
import WhyDifferent from './sections/WhyDifferent';
import FruitDrinks from './sections/FruitDrinks';
import WorldMap from './sections/WorldMap';
import Gallery from './sections/Gallery';
import BrandStory from './sections/BrandStory';
import Newsletter from './sections/Newsletter';
import Footer from './sections/Footer';
import Navigation from './sections/Navigation';
import CustomCursor from './components/CustomCursor';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showNav, setShowNav] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simulate preloader completion
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLoading) return;

    // Show navigation after scrolling past hero
    const handleScroll = () => {
      setShowNav(window.scrollY > window.innerHeight * 0.8);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isLoading]);

  useEffect(() => {
    if (isLoading) return;

    // Initialize scroll animations
    const ctx = gsap.context(() => {
      // Refresh ScrollTrigger after content loads
      ScrollTrigger.refresh();
    }, mainRef);

    return () => ctx.revert();
  }, [isLoading]);

  return (
    <div ref={mainRef} className="relative bg-peak-black min-h-screen">
      <CustomCursor />
      
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      
      <Navigation visible={showNav} />
      
      <main className={`transition-opacity duration-1000 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        <Hero />
        <WaterComparison />
        <WhyDifferent />
        <FruitDrinks />
        <WorldMap />
        <Gallery />
        <BrandStory />
        <Newsletter />
        <Footer />
      </main>
    </div>
  );
}

export default App;
