import { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-navy/95 backdrop-blur-md shadow-lg border-b border-slate-800/50 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="h-10 w-10 rounded-xl bg-brand-lime flex items-center justify-center font-display font-extrabold text-brand-navy text-xl transition-transform group-hover:rotate-6">
              AX
            </div>
            <div>
              <span className={`font-display text-2xl font-bold tracking-tight transition-colors ${
                isScrolled ? 'text-white' : 'text-brand-navy md:text-white'
              }`}>
                Artisan<span className="text-brand-lime">Xpress</span>
              </span>
              <p className="text-[10px] tracking-wider uppercase font-medium text-slate-400 -mt-1 hidden md:block">
                Skilled Hands. Fast Delivery.
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('services')}
              className={`text-sm font-medium hover:text-brand-lime transition-colors cursor-pointer ${
                isScrolled ? 'text-slate-200' : 'text-slate-800 hover:text-brand-lime md:text-white/90'
              }`}
            >
              Our Services
            </button>
            <button
              onClick={() => scrollToSection('why-choose-us')}
              className={`text-sm font-medium hover:text-brand-lime transition-colors cursor-pointer ${
                isScrolled ? 'text-slate-200' : 'text-slate-800 hover:text-brand-lime md:text-white/90'
              }`}
            >
              Why Choose Us
            </button>
            <button
              onClick={() => scrollToSection('work-process')}
              className={`text-sm font-medium hover:text-brand-lime transition-colors cursor-pointer ${
                isScrolled ? 'text-slate-200' : 'text-slate-800 hover:text-brand-lime md:text-white/90'
              }`}
            >
              Work Process
            </button>
            <button
              onClick={() => scrollToSection('booking-form-section')}
              className={`text-sm font-medium hover:text-brand-lime transition-colors cursor-pointer ${
                isScrolled ? 'text-slate-200' : 'text-slate-800 hover:text-brand-lime md:text-white/90'
              }`}
            >
              Book an Artisan
            </button>
            <button
              onClick={() => scrollToSection('contact-section')}
              className={`text-sm font-medium hover:text-brand-lime transition-colors cursor-pointer ${
                isScrolled ? 'text-slate-200' : 'text-slate-800 hover:text-brand-lime md:text-white/90'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:0505304710"
              className={`flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-lg border transition-colors ${
                isScrolled
                  ? 'text-white border-slate-700 hover:bg-slate-800'
                  : 'text-brand-navy border-brand-navy/20 hover:bg-slate-100 md:text-white md:border-white/20 md:hover:bg-white/10'
              }`}
            >
              <Phone className="h-3.5 w-3.5" />
              0505304710
            </a>
            <button
              onClick={() => scrollToSection('booking-form-section')}
              className="bg-brand-lime hover:bg-brand-lime-dark text-brand-navy text-sm font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-brand-lime/20 hover:shadow-brand-lime/30 transition-all transform hover:-translate-y-0.5 cursor-pointer"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`p-2 rounded-lg md:hidden transition-colors cursor-pointer ${
              isScrolled
                ? 'text-white hover:bg-slate-800'
                : 'text-brand-navy hover:bg-slate-100'
            }`}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-brand-navy border-b border-slate-800 absolute top-full left-0 right-0 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4 shadow-xl">
              <button
                onClick={() => scrollToSection('services')}
                className="block w-full text-left py-2 text-slate-200 hover:text-brand-lime text-base font-medium"
              >
                Our Services
              </button>
              <button
                onClick={() => scrollToSection('why-choose-us')}
                className="block w-full text-left py-2 text-slate-200 hover:text-brand-lime text-base font-medium"
              >
                Why Choose Us
              </button>
              <button
                onClick={() => scrollToSection('work-process')}
                className="block w-full text-left py-2 text-slate-200 hover:text-brand-lime text-base font-medium"
              >
                Work Process
              </button>
              <button
                onClick={() => scrollToSection('booking-form-section')}
                className="block w-full text-left py-2 text-slate-200 hover:text-brand-lime text-base font-medium"
              >
                Book an Artisan
              </button>
              <button
                onClick={() => scrollToSection('contact-section')}
                className="block w-full text-left py-2 text-slate-200 hover:text-brand-lime text-base font-medium"
              >
                Contact
              </button>
              <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
                <a
                  href="tel:0505304710"
                  className="flex items-center justify-center gap-2 bg-slate-800 text-white font-semibold py-3 rounded-xl border border-slate-700"
                >
                  <Phone className="h-4 w-4" />
                  Call Support (050 530 4710)
                </a>
                <a
                  href="https://wa.me/233505304710"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl"
                >
                  <MessageSquare className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
                <button
                  onClick={() => scrollToSection('booking-form-section')}
                  className="bg-brand-lime text-brand-navy font-bold py-3 rounded-xl shadow-lg shadow-brand-lime/20"
                >
                  Book an Artisan
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
