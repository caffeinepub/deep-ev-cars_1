import { Check } from 'lucide-react';
import RevealOnScroll from '../motion/RevealOnScroll';

interface FeatureSectionProps {
  title: string;
  description: string;
  features: string[];
  icon: string;
  reverse?: boolean;
}

export default function FeatureSection({
  title,
  description,
  features,
  icon,
  reverse = false,
}: FeatureSectionProps) {
  return (
    <RevealOnScroll>
      <div
        className={`grid md:grid-cols-2 gap-12 items-center ${reverse ? 'md:flex-row-reverse' : ''}`}
      >
        {/* Content */}
        <div className={reverse ? 'md:order-2' : ''}>
          <h2 className="text-4xl font-bold mb-6">
            <span className="text-neon-cyan">{title}</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8">{description}</p>

          <div className="space-y-3">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 rounded-lg bg-card/50 border border-border/50 hover:border-neon-cyan/50 transition-all duration-300 animate-fade-in-left"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Check className="w-5 h-5 text-neon-cyan shrink-0" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Icon */}
        <div className={reverse ? 'md:order-1' : ''}>
          <div className="relative group hover:scale-105 hover:rotate-6 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/20 to-neon-green/20 rounded-3xl blur-3xl group-hover:blur-2xl transition-all duration-300" />
            <div className="relative p-8 rounded-3xl bg-card/50 border border-border/50 group-hover:border-neon-cyan/50 transition-all duration-300">
              <img
                src={icon}
                alt={title}
                className="w-full h-auto drop-shadow-2xl group-hover:scale-110 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </RevealOnScroll>
  );
}
