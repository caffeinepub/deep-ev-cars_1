import { Battery, Zap, Shield, Leaf, Cpu, Globe } from 'lucide-react';

const icons = [
  { icon: Battery, label: 'Long Range', color: 'text-neon-green' },
  { icon: Zap, label: 'Fast Charging', color: 'text-neon-cyan' },
  { icon: Shield, label: 'Safety First', color: 'text-neon-purple' },
  { icon: Leaf, label: 'Eco-Friendly', color: 'text-neon-green' },
  { icon: Cpu, label: 'Smart Tech', color: 'text-neon-cyan' },
  { icon: Globe, label: 'Global Reach', color: 'text-neon-purple' },
];

export default function HoverIconRow() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
      {icons.map((item, index) => (
        <div
          key={index}
          className="group p-6 rounded-xl bg-card/50 border border-border/50 hover:border-neon-cyan/50 transition-all duration-300 hover:shadow-lg hover:shadow-neon-cyan/20 cursor-pointer hover:scale-110 hover:rotate-6"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-full bg-neon-cyan/10 flex items-center justify-center group-hover:bg-neon-cyan/20 transition-colors">
              <item.icon className={`w-8 h-8 ${item.color} group-hover:scale-110 transition-transform`} />
            </div>
            <span className="text-sm font-medium text-center">{item.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
