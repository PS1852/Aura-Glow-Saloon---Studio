import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=2070&auto=format&fit=crop"
          alt="Luxury Salon Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-stone-900/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
        <div className="animate-fade-in-up">
          <span className="inline-block py-1 px-3 border border-white/30 rounded-full text-white/90 text-xs sm:text-sm font-medium tracking-[0.2em] uppercase mb-4 backdrop-blur-sm">
            Premium Salon Experience
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Where Beauty Meets <span className="text-rose-200 italic">Confidence</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-10 font-light max-w-2xl mx-auto">
            Experience world-class hair, skin, and grooming services in the heart of Pune. 
            Relax, rejuvenate, and let your aura glow.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-stone-900 text-sm font-bold tracking-widest uppercase rounded-sm hover:bg-rose-50 transition-transform hover:-translate-y-1 shadow-lg"
            >
              Book Appointment
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center px-8 py-4 border border-white text-white text-sm font-bold tracking-widest uppercase rounded-sm hover:bg-white/10 transition-transform hover:-translate-y-1"
            >
              View Services <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;