import { useState } from 'react';
import RevealOnScroll from '../components/motion/RevealOnScroll';
import ModelCard from '../components/models/ModelCard';
import ModelDetailsModal from '../components/models/ModelDetailsModal';
import { modelsData, type EVModel } from './models/modelsData';

export default function ModelsPage() {
  const [selectedModel, setSelectedModel] = useState<EVModel | null>(null);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-background to-card/30">
        <div className="container mx-auto px-4">
          <RevealOnScroll>
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Our <span className="text-neon-cyan">EV Models</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Discover our range of cutting-edge electric vehicles designed for performance, efficiency,
                and style
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Models Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {modelsData.map((model, index) => (
              <RevealOnScroll key={model.id} delay={index * 0.1}>
                <ModelCard model={model} onViewDetails={() => setSelectedModel(model)} />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Model Details Modal */}
      <ModelDetailsModal
        model={selectedModel}
        isOpen={!!selectedModel}
        onClose={() => setSelectedModel(null)}
      />
    </div>
  );
}
