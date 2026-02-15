import { useEffect, useState } from 'react';

export default function HeroCarVisual() {
  const [glowIntensity, setGlowIntensity] = useState(0.3);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    const interval = setInterval(() => {
      setGlowIntensity((prev) => (prev === 0.3 ? 0.6 : 0.3));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-12 scale-90'}`}>
      {/* Glow Effect */}
      <div
        className="absolute inset-0 blur-3xl bg-gradient-to-r from-neon-cyan/30 to-neon-green/30 rounded-full transition-opacity duration-2000"
        style={{ opacity: glowIntensity }}
      />

      {/* Car Image */}
      <div className="relative z-10">
        <img
          src="/assets/generated/hero-ev-car.dim_1920x1080.png"
          alt="Deep EV Car"
          className="w-full h-auto drop-shadow-2xl"
        />

        {/* Charging Lines Animation */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ filter: 'drop-shadow(0 0 8px oklch(0.6 0.3 200))' }}
        >
          {[...Array(3)].map((_, i) => (
            <line
              key={i}
              x1="10%"
              y1={`${30 + i * 15}%`}
              x2="90%"
              y2={`${30 + i * 15}%`}
              stroke="oklch(0.6 0.3 200)"
              strokeWidth="2"
              className="animate-charging-line"
              style={{ animationDelay: `${1 + i * 0.3}s` }}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}
