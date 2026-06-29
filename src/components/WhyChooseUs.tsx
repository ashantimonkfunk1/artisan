import React from 'react';
import { ShieldCheck, Zap, Award, Lock, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_US } from '../data';

// Map icon strings to Lucide components
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ShieldCheck: ShieldCheck,
  Zap: Zap,
  Award: Award,
  Lock: Lock,
  Users: Users,
};

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="py-20 bg-brand-grey border-y border-brand-grey-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-blue bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100">
            Our Quality Standards
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-navy">
            Why Choose ArtisanXpress?
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Finding a reliable worker shouldn't be a gamble. We raise the bar for local craftsmanship in Ghana by providing professional, secure, and fully accountable project delivery.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {WHY_CHOOSE_US.slice(0, 3).map((item, index) => {
            const IconComponent = iconMap[item.iconName] || ShieldCheck;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-3xl p-8 border border-slate-100 shadow-md shadow-slate-100/50 hover:shadow-xl hover:border-brand-lime/20 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-5">
                  <div className="h-12 w-12 rounded-2xl bg-brand-navy flex items-center justify-center text-brand-lime transition-transform group-hover:scale-110">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}

          {/* Bottom row spans/centering for 4 and 5 */}
          {WHY_CHOOSE_US.slice(3).map((item, index) => {
            const IconComponent = iconMap[item.iconName] || ShieldCheck;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: (index + 3) * 0.1 }}
                className="bg-white rounded-3xl p-8 border border-slate-100 shadow-md shadow-slate-100/50 hover:shadow-xl hover:border-brand-lime/20 transition-all flex flex-col justify-between group md:col-span-1 lg:col-span-1"
              >
                <div className="space-y-5">
                  <div className="h-12 w-12 rounded-2xl bg-brand-navy flex items-center justify-center text-brand-lime transition-transform group-hover:scale-110">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}

          {/* Call to action card in grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-brand-navy text-white rounded-3xl p-8 border border-slate-800 shadow-2xl flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute -right-16 -bottom-16 w-48 h-48 bg-brand-lime/10 rounded-full blur-2xl" />
            <div className="space-y-4 relative z-10">
              <h3 className="font-display text-xl font-bold text-brand-lime">
                Ready to Experience Vetted Quality?
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Connect with our certified craftsmen today. Our dedicated coordinators ensure your job is completed cleanly, on budget, and on schedule.
              </p>
            </div>
            <div className="pt-6 relative z-10">
              <button
                onClick={() => {
                  const element = document.getElementById('booking-form-section');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full bg-brand-lime hover:bg-brand-lime-dark text-brand-navy font-bold py-3 px-6 rounded-xl transition-all transform hover:-translate-y-0.5 shadow-md shadow-brand-lime/10 cursor-pointer text-center"
              >
                Hire an Artisan
              </button>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
