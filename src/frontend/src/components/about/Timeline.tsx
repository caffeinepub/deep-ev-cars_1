import RevealOnScroll from '../motion/RevealOnScroll';
import { Rocket, Lightbulb, Award, Globe, Zap } from 'lucide-react';

const milestones = [
  {
    year: '2020',
    title: 'The Vision',
    description: 'Deep EV Cars was founded with a mission to revolutionize electric mobility',
    icon: Lightbulb,
  },
  {
    year: '2021',
    title: 'First Prototype',
    description: 'Unveiled our first electric vehicle prototype with groundbreaking battery technology',
    icon: Rocket,
  },
  {
    year: '2022',
    title: 'Market Launch',
    description: 'Successfully launched our first production model to critical acclaim',
    icon: Zap,
  },
  {
    year: '2023',
    title: 'Industry Recognition',
    description: 'Received multiple awards for innovation and sustainability',
    icon: Award,
  },
  {
    year: '2024',
    title: 'Global Expansion',
    description: 'Expanded operations to 15 countries across three continents',
    icon: Globe,
  },
];

export default function Timeline() {
  return (
    <div className="relative max-w-4xl mx-auto">
      {/* Timeline Line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-neon-cyan via-neon-green to-neon-cyan hidden md:block" />

      <div className="space-y-12">
        {milestones.map((milestone, index) => (
          <RevealOnScroll key={index} delay={index * 0.1}>
            <div className={`flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              {/* Content */}
              <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                <div className="p-6 rounded-xl bg-card/50 border border-border/50 hover:border-neon-cyan/50 transition-all duration-300 hover:shadow-lg hover:shadow-neon-cyan/10 hover:scale-105">
                  <div className="text-neon-cyan font-bold text-2xl mb-2">{milestone.year}</div>
                  <h3 className="text-xl font-bold mb-2">{milestone.title}</h3>
                  <p className="text-muted-foreground">{milestone.description}</p>
                </div>
              </div>

              {/* Icon */}
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-neon-cyan to-neon-green flex items-center justify-center shadow-lg shadow-neon-cyan/30 hover:scale-110 hover:rotate-6 transition-all duration-300">
                  <milestone.icon className="w-8 h-8 text-background" />
                </div>
              </div>

              {/* Spacer for alternating layout */}
              <div className="flex-1 hidden md:block" />
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </div>
  );
}
