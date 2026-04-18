import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, TrendingUp, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const regions = [
  {
    id: 'india',
    name: 'India',
    status: 'Operating',
    description: '50+ cities across India. Home base and primary market.',
    cities: ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata'],
    position: { x: 68, y: 42 },
    color: '#00E5C3',
    pulse: true
  },
  {
    id: 'dubai',
    name: 'UAE',
    status: 'Operating',
    description: 'Dubai & Abu Dhabi. Premium hospitality partnerships.',
    cities: ['Dubai', 'Abu Dhabi'],
    position: { x: 58, y: 40 },
    color: '#00E5C3',
    pulse: true
  },
  {
    id: 'singapore',
    name: 'Singapore',
    status: 'Operating',
    description: 'Health-conscious market expansion.',
    cities: ['Singapore'],
    position: { x: 75, y: 52 },
    color: '#00E5C3',
    pulse: true
  },
  {
    id: 'usa',
    name: 'USA',
    status: 'Launching 2027',
    description: 'D2C first. Premium positioning in major metros.',
    cities: ['New York', 'Los Angeles', 'San Francisco'],
    position: { x: 18, y: 35 },
    color: '#C9A84C',
    pulse: false
  },
  {
    id: 'uk',
    name: 'UK',
    status: 'Launching 2027',
    description: 'London launch followed by nationwide rollout.',
    cities: ['London', 'Manchester'],
    position: { x: 45, y: 28 },
    color: '#C9A84C',
    pulse: false
  },
  {
    id: 'australia',
    name: 'Australia',
    status: 'Coming Soon',
    description: 'Partnerships in progress. Sydney & Melbourne first.',
    cities: ['Sydney', 'Melbourne'],
    position: { x: 82, y: 68 },
    color: '#E8745A',
    pulse: false
  }
];

const stats = [
  { label: 'Cities', value: 50, suffix: '+' },
  { label: 'Bottles Delivered', value: 2, suffix: 'M+' },
  { label: 'Happy Customers', value: 500, suffix: 'K+' }
];

export default function WorldMap() {
  const sectionRef = useRef<HTMLElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [counters, setCounters] = useState(stats.map(() => 0));
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const mapContainer = mapContainerRef.current;
    const statsContainer = statsRef.current;

    if (!section || !mapContainer || !statsContainer) return;

    const ctx = gsap.context(() => {
      // Map container reveal
      gsap.fromTo(mapContainer,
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

      // Region dots animation
      const dots = section.querySelectorAll('.region-marker');
      gsap.fromTo(dots,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'back.out(2)',
          scrollTrigger: {
            trigger: section,
            start: 'top 50%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Stats counter animation
      ScrollTrigger.create({
        trigger: statsContainer,
        start: 'top 85%',
        onEnter: () => {
          stats.forEach((stat, index) => {
            gsap.to({}, {
              duration: 2.5,
              ease: 'power2.out',
              onUpdate: function() {
                const progress = this.progress();
                setCounters(prev => {
                  const newCounters = [...prev];
                  newCounters[index] = Math.round(stat.value * progress);
                  return newCounters;
                });
              }
            });
          });
        },
        once: true
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Operating':
        return <MapPin size={14} className="text-peak-teal" />;
      case 'Launching 2027':
        return <TrendingUp size={14} className="text-peak-gold" />;
      default:
        return <Clock size={14} className="text-peak-coral" />;
    }
  };

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen w-full py-24 lg:py-32 bg-peak-black overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(0, 229, 195, 0.03) 0%, transparent 60%)'
          }}
        />
      </div>

      {/* Section Header */}
      <div className="section-padding mb-12 text-center relative z-10">
        <span className="label-mono">Global Presence</span>
        <h2 className="heading-lg text-peak-white mt-4">
          Where we flow
        </h2>
        <p className="body-lg text-peak-offwhite/60 mt-4 max-w-xl mx-auto">
          From India to the world. Expanding purity across continents.
        </p>
      </div>

      {/* Map Container */}
      <div 
        ref={mapContainerRef}
        className="relative w-full max-w-6xl mx-auto section-padding"
      >
        {/* World Map SVG */}
        <div className="relative aspect-[2/1] w-full">
          <svg 
            viewBox="0 0 100 50" 
            className="w-full h-full"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Ocean Background */}
            <rect width="100" height="50" fill="transparent" />
            
            {/* World Map Continents - Detailed Paths */}
            <g fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.2" strokeLinejoin="round">
              {/* North America */}
              <path d="M5,12 L8,10 L15,8 L22,10 L28,14 L30,20 L28,28 L24,32 L18,30 L12,26 L8,20 L5,15 Z" />
              {/* South America */}
              <path d="M22,34 L26,32 L30,36 L32,44 L30,50 L26,52 L22,48 L20,42 Z" />
              {/* Europe */}
              <path d="M42,14 L48,12 L54,14 L56,20 L52,24 L46,22 L42,18 Z" />
              {/* Africa */}
              <path d="M44,26 L52,24 L58,28 L60,38 L56,48 L50,50 L44,46 L42,36 Z" />
              {/* Asia */}
              <path d="M56,12 L65,10 L78,12 L88,18 L92,28 L88,40 L80,46 L70,44 L62,38 L58,28 L56,18 Z" />
              {/* Australia */}
              <path d="M78,50 L86,48 L92,52 L90,58 L82,60 L76,56 Z" />
            </g>

            {/* Filled Continents (subtle) */}
            <g fill="rgba(255,255,255,0.03)" stroke="none">
              <path d="M5,12 L8,10 L15,8 L22,10 L28,14 L30,20 L28,28 L24,32 L18,30 L12,26 L8,20 L5,15 Z" />
              <path d="M22,34 L26,32 L30,36 L32,44 L30,50 L26,52 L22,48 L20,42 Z" />
              <path d="M42,14 L48,12 L54,14 L56,20 L52,24 L46,22 L42,18 Z" />
              <path d="M44,26 L52,24 L58,28 L60,38 L56,48 L50,50 L44,46 L42,36 Z" />
              <path d="M56,12 L65,10 L78,12 L88,18 L92,28 L88,40 L80,46 L70,44 L62,38 L58,28 L56,18 Z" />
              <path d="M78,50 L86,48 L92,52 L90,58 L82,60 L76,56 Z" />
            </g>

            {/* Connection Lines */}
            <g stroke="rgba(0,229,195,0.15)" strokeWidth="0.15" fill="none" strokeDasharray="1,2">
              {/* India to Dubai */}
              <path d="M68,42 Q63,41 58,40">
                <animate attributeName="stroke-dashoffset" from="10" to="0" dur="3s" repeatCount="indefinite" />
              </path>
              {/* India to Singapore */}
              <path d="M68,42 Q71,47 75,52">
                <animate attributeName="stroke-dashoffset" from="10" to="0" dur="2.5s" repeatCount="indefinite" />
              </path>
              {/* India to USA */}
              <path d="M68,42 Q43,38 18,35">
                <animate attributeName="stroke-dashoffset" from="20" to="0" dur="4s" repeatCount="indefinite" />
              </path>
              {/* India to UK */}
              <path d="M68,42 Q56,35 45,28">
                <animate attributeName="stroke-dashoffset" from="15" to="0" dur="3.5s" repeatCount="indefinite" />
              </path>
              {/* India to Australia */}
              <path d="M68,42 Q75,55 82,68">
                <animate attributeName="stroke-dashoffset" from="15" to="0" dur="3s" repeatCount="indefinite" />
              </path>
            </g>
          </svg>

          {/* Region Markers */}
          {regions.map((region) => (
            <div
              key={region.id}
              className="region-marker absolute"
              style={{ 
                left: `${region.position.x}%`, 
                top: `${region.position.y}%`,
                transform: 'translate(-50%, -50%)'
              }}
              onMouseEnter={() => setHoveredRegion(region.id)}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => setActiveRegion(activeRegion === region.id ? null : region.id)}
            >
              {/* Pulse Ring for operating regions */}
              {region.pulse && (
                <div className="absolute inset-0 -m-3">
                  <div 
                    className="w-6 h-6 rounded-full animate-ping"
                    style={{ 
                      backgroundColor: `${region.color}30`,
                      border: `1px solid ${region.color}50`
                    }}
                  />
                </div>
              )}
              
              {/* Marker Dot */}
              <div 
                className={`relative w-4 h-4 rounded-full cursor-pointer transition-all duration-300 ${
                  hoveredRegion === region.id || activeRegion === region.id ? 'scale-150' : ''
                }`}
                style={{
                  backgroundColor: region.color,
                  boxShadow: `0 0 20px ${region.color}60`,
                  border: '2px solid rgba(255,255,255,0.3)'
                }}
              />

              {/* Region Label (always visible for operating, on hover for others) */}
              <div 
                className={`absolute left-1/2 -translate-x-1/2 bottom-full mb-2 whitespace-nowrap transition-all duration-300 ${
                  region.pulse || hoveredRegion === region.id || activeRegion === region.id
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-2 pointer-events-none'
                }`}
              >
                <div className="glass-card rounded-lg px-3 py-2 text-center">
                  <span 
                    className="font-mono text-[10px] uppercase tracking-wider block mb-0.5"
                    style={{ color: region.color }}
                  >
                    {region.status}
                  </span>
                  <span className="font-serif text-sm text-peak-white">
                    {region.name}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Region Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
          {regions.map((region) => (
            <div
              key={region.id}
              className={`glass-card rounded-xl p-5 transition-all duration-300 cursor-pointer ${
                activeRegion === region.id ? 'ring-1 ring-peak-teal/50' : ''
              }`}
              onClick={() => setActiveRegion(activeRegion === region.id ? null : region.id)}
              onMouseEnter={() => setHoveredRegion(region.id)}
              onMouseLeave={() => setHoveredRegion(null)}
            >
              <div className="flex items-start gap-3">
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ 
                    backgroundColor: `${region.color}20`,
                    border: `1px solid ${region.color}40`
                  }}
                >
                  {getStatusIcon(region.status)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-serif text-lg text-peak-white">{region.name}</h4>
                    <span 
                      className="font-mono text-[10px] uppercase px-2 py-0.5 rounded-full"
                      style={{ 
                        backgroundColor: `${region.color}20`,
                        color: region.color
                      }}
                    >
                      {region.status}
                    </span>
                  </div>
                  <p className="text-sm text-peak-offwhite/60 mb-2">{region.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {region.cities.map((city) => (
                      <span 
                        key={city}
                        className="text-xs text-peak-offwhite/40"
                      >
                        {city}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Counter */}
      <div 
        ref={statsRef}
        className="section-padding mt-20"
      >
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={stat.label} className="text-center">
              <div className="font-serif text-4xl sm:text-5xl lg:text-6xl text-peak-white mb-2">
                {counters[index]}{stat.suffix}
              </div>
              <div className="font-mono text-xs uppercase tracking-widest text-peak-offwhite/50">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
