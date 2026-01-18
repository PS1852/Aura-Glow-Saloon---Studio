import React from 'react';
import { ShieldCheck, UserCheck, Star, LucideIcon } from 'lucide-react';
import { FEATURES } from '../constants';

const iconMap: Record<string, LucideIcon> = {
  ShieldCheck,
  UserCheck,
  Star
};

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-stone-900 mb-4">Why Choose Aura Glow?</h2>
          <div className="w-20 h-1 bg-rose-300 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {FEATURES.map((feature, index) => {
            const Icon = iconMap[feature.iconName];
            return (
              <div 
                key={feature.id}
                className="group p-8 border border-stone-100 bg-stone-50 hover:border-rose-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 rounded-lg text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-rose-100 text-rose-500 mb-6 group-hover:bg-rose-500 group-hover:text-white transition-colors">
                  {Icon && <Icon size={32} />}
                </div>
                <h3 className="font-serif text-xl font-semibold text-stone-900 mb-3">{feature.title}</h3>
                <p className="text-stone-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;