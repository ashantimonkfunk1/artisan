import { Phone, ArrowRight, ShieldCheck, Award, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

// Use the generated image path
const HERO_IMAGE_URL = '/src/assets/images/african_artisan_hero_1782691447114.jpg';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative bg-brand-navy pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden"
    >
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#1e293b,transparent_60%)] opacity-40 pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-lime/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left: Text Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-lime/10 border border-brand-lime/20 text-brand-lime font-display font-semibold text-xs uppercase tracking-wider"
            >
              <MapPin className="h-3 w-3" />
              Ghana's #1 Artisan Booking Platform
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight"
            >
              Need Skilled <span className="text-brand-lime">Artisans</span> for Quality Work?
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed"
            >
              We connect you to trusted, vetted, and supervised professionals across Ghana for fast, safe, and quality services. From metal works to premium interior finishing, we deliver excellence.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <button
                onClick={() => scrollToSection('booking-form-section')}
                className="w-full sm:w-auto bg-brand-lime hover:bg-brand-lime-dark text-brand-navy font-extrabold text-base px-8 py-4 rounded-xl shadow-lg shadow-brand-lime/15 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer group"
              >
                Book an Artisan
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
              <a
                href="tel:0505304710"
                className="w-full sm:w-auto bg-transparent hover:bg-slate-800 text-white font-bold text-base px-8 py-4 rounded-xl border border-slate-700 hover:border-slate-600 transition-all flex items-center justify-center gap-2"
              >
                <Phone className="h-5 w-5 text-brand-lime" />
                Call Now: 050 530 4710
              </a>
            </motion.div>

            {/* Trust features */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-8 border-t border-slate-800/80 grid grid-cols-3 gap-4"
            >
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                <span className="font-display text-2xl sm:text-3xl font-bold text-brand-lime">100%</span>
                <span className="text-xs text-slate-400 font-medium">Vetted Artisans</span>
              </div>
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left border-x border-slate-800/80 px-2">
                <span className="font-display text-2xl sm:text-3xl font-bold text-brand-lime">Fully</span>
                <span className="text-xs text-slate-400 font-medium">Supervised Jobs</span>
              </div>
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                <span className="font-display text-2xl sm:text-3xl font-bold text-brand-lime">24/7</span>
                <span className="text-xs text-slate-400 font-medium">Support Center</span>
              </div>
            </motion.div>
          </div>

          {/* Hero Right: High Quality Artisan Image Container */}
          <div className="lg:col-span-5 relative flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative w-full max-w-md lg:max-w-none"
            >
              {/* Background solid offset cards */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-brand-lime to-brand-blue opacity-30 blur-lg" />
              <div className="absolute inset-0 bg-brand-navy rounded-3xl transform rotate-3 scale-102 border border-slate-800/50 -z-10" />
              
              <div className="relative rounded-3xl overflow-hidden border-2 border-slate-800 bg-slate-900 shadow-2xl aspect-[4/3] group">
                <img
                  src={HERO_IMAGE_URL}
                  alt="Certified Ghana Artisan with helmet and tools"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-103"
                  referrerPolicy="no-referrer"
                />
                
                {/* Embedded dynamic badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-brand-navy/90 backdrop-blur-md border border-slate-700/80 p-4 rounded-2xl flex items-center gap-3">
                  <div className="bg-brand-lime/20 p-2 rounded-xl text-brand-lime">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-white font-display font-semibold text-sm">ArtisanXpress Verified</h3>
                    <p className="text-xs text-slate-300">Fast, safe & fully insured work guarantee.</p>
                  </div>
                </div>
              </div>

              {/* Decorative accent elements */}
              <div className="absolute -top-4 -left-4 bg-brand-lime text-brand-navy rounded-2xl p-3 font-display font-bold shadow-lg flex items-center gap-1.5 transform -rotate-6 text-xs">
                <Award className="h-4 w-4" />
                Guaranteed Satisfaction
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
