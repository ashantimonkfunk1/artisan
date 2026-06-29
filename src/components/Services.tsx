import React from 'react';
import {
  Hammer,
  LayoutGrid,
  Paintbrush,
  Droplet,
  Wrench,
  Zap,
  Sparkles,
  Trash2,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES } from '../data';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Hammer: Hammer,
  LayoutGrid: LayoutGrid,
  Paintbrush: Paintbrush,
  Droplet: Droplet,
  Wrench: Wrench,
  Zap: Zap,
  Sparkles: Sparkles,
  Trash2: Trash2,
};

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const handleBookService = (serviceName: string) => {
    onSelectService(serviceName);
    const element = document.getElementById('booking-form-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-navy text-white rounded-[2.5rem] p-8 md:p-12 lg:p-16 border border-brand-lime/10 shadow-2xl relative overflow-hidden">
          {/* Decorative gradient overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#1e293b,transparent_60%)] opacity-35 pointer-events-none" />

          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 relative z-10">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-navy bg-brand-lime px-4 py-1.5 rounded-full">
              Our Expertise
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Professional Services We Offer
            </h2>
            <p className="text-base text-slate-300">
              Select from our range of rigorously vetted specialties. Whether it's structural carpentry or urgent pipe repair, we deploy absolute experts.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {SERVICES.map((service, index) => {
              const IconComponent = iconMap[service.iconName] || Wrench;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group relative bg-white/5 border border-white/10 hover:bg-brand-lime hover:text-brand-navy hover:border-brand-lime rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between cursor-pointer"
                >
                  <div className="space-y-4">
                    {/* Icon Shield */}
                    <div className="h-12 w-12 rounded-xl bg-white/10 border border-white/10 group-hover:bg-brand-navy group-hover:border-brand-navy flex items-center justify-center text-brand-lime group-hover:text-brand-lime transition-colors duration-300">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="font-display text-lg font-bold text-white group-hover:text-brand-navy transition-colors duration-300">
                        {service.name}
                      </h3>
                      <p className="text-xs text-slate-300 group-hover:text-brand-navy/80 transition-colors duration-300 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Arrow Action */}
                  <div className="pt-6">
                    <button
                      onClick={() => handleBookService(service.name)}
                      className="flex items-center gap-1.5 text-xs font-bold text-brand-lime group-hover:text-brand-navy transition-colors duration-300 cursor-pointer text-left"
                    >
                      <span>Request Service</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
