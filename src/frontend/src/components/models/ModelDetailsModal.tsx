import { X, Battery, Gauge, Zap, DollarSign, Check } from 'lucide-react';
import { useEffect } from 'react';
import { type EVModel } from '../../pages/models/modelsData';

interface ModelDetailsModalProps {
  model: EVModel | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ModelDetailsModal({ model, isOpen, onClose }: ModelDetailsModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!model || !isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-background/80 backdrop-blur-sm z-50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Modal */}
      <div
        className={`fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-4xl md:max-h-[90vh] bg-card border border-border/50 rounded-2xl shadow-2xl z-50 overflow-hidden transition-all duration-300 ${
          isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
        }`}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-background/80 hover:bg-background transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Content */}
        <div className="overflow-y-auto max-h-[90vh]">
          {/* Image */}
          <div className="relative h-64 md:h-96 overflow-hidden">
            <img src={model.image} alt={model.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
          </div>

          {/* Details */}
          <div className="p-6 md:p-8">
            <div className="mb-6">
              <h2 className="text-4xl font-bold mb-2">{model.name}</h2>
              <p className="text-xl text-neon-cyan">{model.tagline}</p>
            </div>

            <p className="text-muted-foreground mb-8">{model.description}</p>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                <Battery className="w-6 h-6 text-neon-green mb-2" />
                <div className="text-xs text-muted-foreground">Range</div>
                <div className="text-xl font-bold">{model.range} mi</div>
              </div>
              <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                <Zap className="w-6 h-6 text-neon-cyan mb-2" />
                <div className="text-xs text-muted-foreground">Top Speed</div>
                <div className="text-xl font-bold">{model.speed} mph</div>
              </div>
              <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                <Gauge className="w-6 h-6 text-neon-purple mb-2" />
                <div className="text-xs text-muted-foreground">Battery</div>
                <div className="text-xl font-bold">{model.battery} kWh</div>
              </div>
              <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                <DollarSign className="w-6 h-6 text-neon-green mb-2" />
                <div className="text-xs text-muted-foreground">Price</div>
                <div className="text-xl font-bold">{model.price}</div>
              </div>
            </div>

            {/* Features */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-4">Key Features</h3>
              <div className="grid md:grid-cols-2 gap-3">
                {model.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-background/50">
                    <Check className="w-5 h-5 text-neon-cyan shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <button className="w-full py-4 bg-gradient-to-r from-neon-cyan to-neon-green text-background font-bold text-lg rounded-full hover:shadow-lg hover:shadow-neon-cyan/50 transition-all duration-300 hover:scale-105">
              Configure Your {model.name}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
