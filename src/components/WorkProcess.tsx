import { motion } from 'motion/react';
import { WORK_PROCESS } from '../data';
import { CheckCircle2, ShieldCheck, HelpCircle } from 'lucide-react';

export default function WorkProcess() {
  return (
    <section id="work-process" className="py-20 bg-brand-navy text-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,#1e293b,transparent_60%)] opacity-30" />
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-lime/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-lime bg-slate-800/80 px-3.5 py-1.5 rounded-full border border-slate-700/50">
            Smooth Execution
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Our Work Process
          </h2>
          <p className="text-base text-slate-300">
            From the moment you contact us to the final site handover, here is the stress-free journey we follow to guarantee premium results.
          </p>
        </div>

        {/* Timeline Path (Desktop / Mobile combined) */}
        <div className="relative border-l border-slate-700/60 ml-4 md:ml-8 lg:border-l-0 lg:ml-0 lg:grid lg:grid-cols-7 lg:gap-4 lg:pt-8">
          
          {/* Horizontal connection line for desktop */}
          <div className="hidden lg:block absolute top-14 left-4 right-4 h-[1.5px] bg-gradient-to-r from-brand-lime via-brand-blue to-brand-lime-dark opacity-30 -z-10" />

          {WORK_PROCESS.map((step, index) => {
            return (
              <motion.div
                key={step.stepNumber}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="relative pl-10 pb-10 lg:pl-0 lg:pb-0 text-left lg:text-center group"
              >
                {/* Visual Step Marker */}
                <div className="absolute left-0 top-1 lg:static lg:mx-auto lg:mb-4 h-10 w-10 md:h-12 md:w-12 rounded-full bg-slate-800 border-2 border-brand-lime text-brand-lime font-display font-bold text-sm md:text-base flex items-center justify-center transition-all duration-300 group-hover:bg-brand-lime group-hover:text-brand-navy shadow-lg shadow-brand-lime/10">
                  {step.stepNumber}
                </div>

                {/* Text Content */}
                <div className="space-y-2 lg:px-2">
                  <h3 className="font-display text-base md:text-lg font-bold text-white group-hover:text-brand-lime transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Accountability & Guarantee Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 bg-slate-800/55 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-slate-700/60 max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-6"
        >
          <div className="h-14 w-14 rounded-2xl bg-brand-lime/15 flex items-center justify-center text-brand-lime shrink-0">
            <ShieldCheck className="h-8 w-8" />
          </div>
          <div className="space-y-2 text-center md:text-left">
            <h4 className="font-display text-lg font-bold text-white">
              The Group Leader Advantage
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              Every job has an assigned, highly experienced <strong>Group Leader</strong> who manages prompt execution, conducts strict safety checklists, enforces structural standards, and represents you directly. You never have to supervise or argue with artisans on site.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
