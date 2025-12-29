import { Lightbulb, Zap, Heart, Sparkles } from 'lucide-react';

const pillars = [
  {
    icon: Lightbulb,
    title: 'Innovative',
    description: 'Cutting-edge design solutions that set your practice apart from the competition.',
  },
  {
    icon: Zap,
    title: 'Efficient',
    description: 'Streamlined workflows and optimized spaces that maximize productivity.',
  },
  {
    icon: Heart,
    title: 'Painless',
    description: 'Smooth project management and execution from concept to completion.',
  },
  {
    icon: Sparkles,
    title: 'Unique',
    description: 'Custom-tailored designs that reflect your practice\'s identity and values.',
  },
];

export default function ValueProps() {
  return (
    <section className="bg-surface py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-none border-t-4 border-primary hover:shadow-xl transition-shadow duration-300"
              >
                <div className="bg-accent/20 w-16 h-16 flex items-center justify-center mb-6">
                  <Icon className="text-primary" size={32} strokeWidth={2} />
                </div>
                <h3 className="font-heading font-bold text-2xl text-dark mb-3">
                  {pillar.title}
                </h3>
                <p className="text-dark/70 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
