import { Battery, Gauge, Zap } from 'lucide-react';
import { type EVModel } from '../../pages/models/modelsData';

interface ModelCardProps {
  model: EVModel;
  onViewDetails: () => void;
}

export default function ModelCard({ model, onViewDetails }: ModelCardProps) {
  return (
    <div className="group relative rounded-2xl bg-card/50 border border-border/50 overflow-hidden hover:border-neon-cyan/50 transition-all duration-300 hover:shadow-2xl hover:shadow-neon-cyan/20 hover:-translate-y-2 hover:scale-105">
      {/* Image */}
      <div className="relative overflow-hidden aspect-[3/2]">
        <img
          src={model.image}
          alt={model.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60" />

        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-neon-cyan/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-2xl font-bold mb-1">{model.name}</h3>
          <p className="text-sm text-neon-cyan">{model.tagline}</p>
        </div>

        {/* Specs */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="flex flex-col items-center p-3 rounded-lg bg-background/50">
            <Battery className="w-5 h-5 text-neon-green mb-1" />
            <span className="text-xs text-muted-foreground">Range</span>
            <span className="text-sm font-bold">{model.range}mi</span>
          </div>
          <div className="flex flex-col items-center p-3 rounded-lg bg-background/50">
            <Zap className="w-5 h-5 text-neon-cyan mb-1" />
            <span className="text-xs text-muted-foreground">Speed</span>
            <span className="text-sm font-bold">{model.speed}mph</span>
          </div>
          <div className="flex flex-col items-center p-3 rounded-lg bg-background/50">
            <Gauge className="w-5 h-5 text-neon-purple mb-1" />
            <span className="text-xs text-muted-foreground">Battery</span>
            <span className="text-sm font-bold">{model.battery}kWh</span>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-muted-foreground">Starting at</span>
            <div className="text-2xl font-bold text-neon-cyan">{model.price}</div>
          </div>
          <button
            onClick={onViewDetails}
            className="px-6 py-3 bg-gradient-to-r from-neon-cyan to-neon-green text-background font-semibold rounded-full hover:shadow-lg hover:shadow-neon-cyan/50 transition-all duration-300 hover:scale-105"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
