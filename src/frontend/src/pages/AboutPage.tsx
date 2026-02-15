import RevealOnScroll from '../components/motion/RevealOnScroll';
import Timeline from '../components/about/Timeline';
import HoverIconRow from '../components/about/HoverIconRow';
import { Leaf, Lightbulb, Users, Target } from 'lucide-react';
import { SITE_NAME } from '../config/site';

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-background to-card/30">
        <div className="container mx-auto px-4">
          <RevealOnScroll>
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                About <span className="text-neon-cyan">{SITE_NAME}</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Pioneering the future of sustainable mobility through innovation, technology, and passion
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <RevealOnScroll>
              <div>
                <h2 className="text-4xl font-bold mb-6">
                  Our <span className="text-neon-green">Vision</span>
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  At {SITE_NAME}, we envision a world where sustainable mobility is not just a choice, but
                  the standard. Our mission is to accelerate the transition to electric vehicles by creating
                  cars that don't compromise on performance, luxury, or environmental responsibility.
                </p>
                <p className="text-lg text-muted-foreground">
                  We believe that the future of transportation lies in clean energy, smart technology, and
                  innovative design. Every vehicle we create is a step towards a cleaner, more sustainable
                  planet for future generations.
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.2}>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: Leaf, title: 'Sustainable', desc: 'Zero emissions' },
                  { icon: Lightbulb, title: 'Innovative', desc: 'Cutting-edge tech' },
                  { icon: Users, title: 'Customer First', desc: 'Your satisfaction' },
                  { icon: Target, title: 'Performance', desc: 'Unmatched power' },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="p-6 rounded-xl bg-card/50 border border-border/50 hover:border-neon-cyan/50 transition-all duration-300 hover:shadow-lg hover:shadow-neon-cyan/10"
                  >
                    <item.icon className="w-10 h-10 text-neon-cyan mb-3" />
                    <h3 className="font-bold mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Innovation Section */}
      <section className="py-20 bg-gradient-to-b from-card/30 to-background">
        <div className="container mx-auto px-4">
          <RevealOnScroll>
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-bold mb-6 text-center">
                Innovation in <span className="text-neon-cyan">Electric Vehicles</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8 text-center">
                Our commitment to innovation drives everything we do. From advanced battery technology to
                autonomous driving systems, we're constantly pushing the boundaries of what's possible.
              </p>

              <div className="grid md:grid-cols-3 gap-6 mt-12">
                {[
                  {
                    title: 'Battery Technology',
                    desc: 'Next-gen solid-state batteries with 500+ mile range and 15-year lifespan',
                  },
                  {
                    title: 'AI Integration',
                    desc: 'Smart systems that learn your driving patterns and optimize performance',
                  },
                  {
                    title: 'Sustainable Materials',
                    desc: 'Eco-friendly interiors made from recycled and renewable materials',
                  },
                ].map((item, index) => (
                  <RevealOnScroll key={index} delay={index * 0.1}>
                    <div className="p-6 rounded-xl bg-card/50 border border-border/50 hover:border-neon-green/50 transition-all duration-300">
                      <h3 className="text-xl font-bold mb-3 text-neon-green">{item.title}</h3>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </RevealOnScroll>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <RevealOnScroll>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">
                Our <span className="text-neon-cyan">Journey</span>
              </h2>
              <p className="text-muted-foreground text-lg">
                From vision to reality - the milestones that shaped {SITE_NAME}
              </p>
            </div>
          </RevealOnScroll>
          <Timeline />
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-b from-card/30 to-background">
        <div className="container mx-auto px-4">
          <RevealOnScroll>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">
                Our <span className="text-neon-green">Core Values</span>
              </h2>
              <p className="text-muted-foreground text-lg">
                The principles that guide everything we do
              </p>
            </div>
          </RevealOnScroll>
          <HoverIconRow />
        </div>
      </section>
    </div>
  );
}
