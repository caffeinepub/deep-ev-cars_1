import { Link } from '@tanstack/react-router';
import { ArrowRight, Zap, Battery, Gauge } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';
import RevealOnScroll from '../components/motion/RevealOnScroll';
import HeroCarVisual from '../components/home/HeroCarVisual';
import AnimatedStats from '../components/home/AnimatedStats';
import { SITE_NAME } from '../config/site';

export default function HomePage() {
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section with Parallax */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-card/50">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              transform: `translateY(${scrollY * 0.5}px)`,
              backgroundImage: `radial-gradient(circle at 20% 50%, oklch(0.6 0.3 200 / 0.1) 0%, transparent 50%),
                               radial-gradient(circle at 80% 80%, oklch(0.6 0.3 160 / 0.1) 0%, transparent 50%)`,
            }}
          />
        </div>

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            transform: `translateY(${scrollY * 0.3}px)`,
            backgroundImage: `linear-gradient(oklch(0.6 0.3 200 / 0.1) 1px, transparent 1px),
                             linear-gradient(90deg, oklch(0.6 0.3 200 / 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />

        <div className="container mx-auto px-4 relative z-10 pt-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="text-center lg:text-left animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 mb-6 animate-fade-in">
                <Zap className="w-4 h-4 text-neon-cyan" />
                <span className="text-sm text-neon-cyan font-medium">The Future is Electric</span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                <span className="block bg-gradient-to-r from-neon-cyan via-neon-green to-neon-cyan bg-clip-text text-transparent animate-gradient animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                  Driving the Future
                </span>
                <span className="block text-foreground mt-2 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                  with {SITE_NAME}
                </span>
              </h1>

              <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 animate-fade-in" style={{ animationDelay: '0.7s' }}>
                Experience the next generation of sustainable mobility with cutting-edge electric vehicles
                designed for performance, efficiency, and the planet.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: '0.9s' }}>
                <Link
                  to="/models"
                  className="group px-8 py-4 bg-gradient-to-r from-neon-cyan to-neon-green text-background font-semibold rounded-full hover:shadow-lg hover:shadow-neon-cyan/50 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                >
                  Explore EV Models
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/about"
                  className="px-8 py-4 border-2 border-neon-cyan/50 text-neon-cyan font-semibold rounded-full hover:bg-neon-cyan/10 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                >
                  Learn More
                </Link>
              </div>
            </div>

            {/* Hero Car Visual */}
            <HeroCarVisual />
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in" style={{ animationDelay: '1.5s' }}>
          <div className="w-6 h-10 border-2 border-neon-cyan/50 rounded-full flex items-start justify-center p-2 animate-bounce-slow">
            <div className="w-1 h-2 bg-neon-cyan rounded-full" />
          </div>
        </div>
      </section>

      {/* Animated Stats Section */}
      <RevealOnScroll>
        <section className="py-20 bg-gradient-to-b from-card/50 to-background">
          <div className="container mx-auto px-4">
            <AnimatedStats />
          </div>
        </section>
      </RevealOnScroll>

      {/* Features Preview */}
      <RevealOnScroll>
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Why Choose <span className="text-neon-cyan">Deep EV</span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Experience the perfect blend of innovation, performance, and sustainability
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Battery,
                  title: 'Extended Range',
                  description: 'Travel up to 500+ miles on a single charge with our advanced battery technology',
                },
                {
                  icon: Zap,
                  title: 'Lightning Fast',
                  description: '0-60 mph in under 3 seconds with instant torque delivery',
                },
                {
                  icon: Gauge,
                  title: 'Smart Performance',
                  description: 'AI-powered systems optimize efficiency and driving dynamics in real-time',
                },
              ].map((feature, index) => (
                <RevealOnScroll key={index} delay={index * 0.2}>
                  <div className="group p-8 rounded-2xl bg-card/50 border border-border/50 hover:border-neon-cyan/50 transition-all duration-300 hover:shadow-lg hover:shadow-neon-cyan/10 hover:-translate-y-2">
                    <div className="w-16 h-16 rounded-full bg-neon-cyan/10 flex items-center justify-center mb-6 group-hover:bg-neon-cyan/20 transition-colors">
                      <feature.icon className="w-8 h-8 text-neon-cyan" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>
      </RevealOnScroll>
    </div>
  );
}
