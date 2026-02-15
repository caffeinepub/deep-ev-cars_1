import { useRef, useEffect, useState } from 'react';
import { Battery, Zap, Gauge } from 'lucide-react';

interface Stat {
  icon: typeof Battery;
  label: string;
  value: number;
  suffix: string;
  color: string;
}

const stats: Stat[] = [
  { icon: Battery, label: 'Range', value: 520, suffix: ' miles', color: 'text-neon-green' },
  { icon: Zap, label: 'Top Speed', value: 200, suffix: ' mph', color: 'text-neon-cyan' },
  { icon: Gauge, label: 'Battery Life', value: 15, suffix: ' years', color: 'text-neon-purple' },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function AnimatedStats() {
  return (
    <div className="grid md:grid-cols-3 gap-8">
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className="relative group animate-fade-in-up"
          style={{ animationDelay: `${index * 0.2}s` }}
        >
          <div className="p-8 rounded-2xl bg-card/50 border border-border/50 hover:border-neon-cyan/50 transition-all duration-300 hover:shadow-lg hover:shadow-neon-cyan/10">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-full bg-neon-cyan/10 flex items-center justify-center group-hover:bg-neon-cyan/20 transition-colors">
                <stat.icon className={`w-7 h-7 ${stat.color}`} />
              </div>
              <div>
                <div className={`text-4xl font-bold ${stat.color}`}>
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
