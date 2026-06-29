import { Phone, Mail, MapPin, Clock, MessageSquare, ExternalLink, Globe } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact-section" className="bg-brand-navy text-white relative pt-20 pb-8 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,#1e293b,transparent_60%)] opacity-30 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Contact info grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-slate-800">
          
          {/* Brand Info (4 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-xl bg-brand-lime flex items-center justify-center font-display font-extrabold text-brand-navy text-xl">
                AX
              </div>
              <span className="font-display text-2xl font-bold tracking-tight text-white">
                Artisan<span className="text-brand-lime">Xpress</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Ghana's premier unified platform connecting private, commercial, and construction clients with verified, supervised craftsmen. We focus on premium structural finishing, safety compliance, and robust execution.
            </p>
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-brand-lime font-display font-semibold text-xs uppercase tracking-wider">
              <span>Skilled Hands. Fast Delivery.</span>
            </div>
          </div>

          {/* Contact Details (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <h3 className="font-display text-lg font-bold text-white border-l-2 border-brand-lime pl-3">
              Reach Our Operations Desk
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="h-9 w-9 rounded-xl bg-slate-800 flex items-center justify-center text-brand-lime shrink-0">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">Hotline / Support Lines</p>
                  <div className="flex flex-col gap-0.5">
                    <a href="tel:0505304710" className="text-sm font-bold text-white hover:text-brand-lime transition-colors">
                      050 530 4710
                    </a>
                    <a href="tel:0551400645" className="text-sm font-bold text-slate-300 hover:text-brand-lime transition-colors">
                      055 140 0645
                    </a>
                  </div>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <div className="h-9 w-9 rounded-xl bg-slate-800 flex items-center justify-center text-brand-lime shrink-0">
                  <Globe className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">Official Website</p>
                  <a href="https://www.artisanxpress.com" target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-white hover:text-brand-lime transition-colors flex items-center gap-1">
                    www.artisanxpress.com
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <div className="h-9 w-9 rounded-xl bg-slate-800 flex items-center justify-center text-brand-lime shrink-0">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">Email Address</p>
                  <a href="mailto:info@artisanxpress.com" className="text-sm font-bold text-white hover:text-brand-lime transition-colors">
                    info@artisanxpress.com
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Quick Actions & Hours (3 cols) */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="font-display text-lg font-bold text-white border-l-2 border-brand-lime pl-3">
              Office Hours
            </h3>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-center justify-between">
                <span>Monday - Friday</span>
                <span className="font-semibold text-white">8:00 AM - 6:00 PM</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Saturday</span>
                <span className="font-semibold text-white">9:00 AM - 4:00 PM</span>
              </li>
              <li className="flex items-center justify-between text-brand-lime font-bold">
                <span>Emergency Services</span>
                <span>24/7 Available</span>
              </li>
            </ul>

            <div className="pt-3">
              <a
                href="https://wa.me/233505304710"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/20 transition-all transform hover:-translate-y-0.5 text-center"
              >
                <MessageSquare className="h-4.5 w-4.5" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

        </div>

        {/* Sub-footer metadata details */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium">
          <div className="flex flex-wrap items-center gap-1.5 text-center md:text-left">
            <span>© {currentYear} ArtisanXpress. All rights reserved.</span>
            <span className="hidden md:inline">•</span>
            <span>Skilled Hands. Fast Delivery.</span>
          </div>
          <div className="flex gap-4">
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Privacy Guarantee</span>
            <span>•</span>
            <span>Accra, Ghana</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
