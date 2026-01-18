import React from 'react';
import { SERVICES } from '../constants';
import { Scissors, Sparkles, Flower, Palette, LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Scissors,
  Sparkles,
  Flower,
  Palette
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-rose-500 font-medium tracking-widest uppercase text-sm">Our Expertise</span>
          <h2 className="font-serif text-3xl md:text-5xl text-stone-900 mt-2 mb-6">Premium Services</h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Indulge in a wide range of beauty and grooming treatments designed to help you look and feel your absolute best.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.iconName];
            return (
              <div key={service.id} className="group relative h-[400px] overflow-hidden rounded-lg shadow-md cursor-pointer">
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-stone-900/40 group-hover:bg-stone-900/60 transition-colors duration-300"></div>
                </div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="mb-4 transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-75">
                     <span className="inline-block p-2 bg-rose-500 rounded-full mb-2">
                       {Icon && <Icon size={20} />}
                     </span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold mb-2">{service.title}</h3>
                  <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-300">
                    <p className="text-white/80 text-sm mb-4 line-clamp-3 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                      {service.description}
                    </p>
                    <p className="font-medium text-rose-300 opacity-0 group-hover:opacity-100 transition-opacity delay-150">
                      {service.priceRange}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-12 text-center">
          <a href="#contact" className="inline-block border-b-2 border-stone-900 text-stone-900 pb-1 font-semibold hover:text-rose-600 hover:border-rose-600 transition-colors">
            View Full Price List
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;