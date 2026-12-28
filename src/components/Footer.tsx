import React from 'react';
import {Clock, MapPin, MessageCircle, Phone} from 'lucide-react';
import {BUSINESS_INFO, SERVICES, getWhatsAppUrl} from '../data/siteData';
import {HydraulicLogo} from './HydraulicLogo';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1120] text-slate-300 border-t border-slate-800 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Summary */}
          <div className="lg:col-span-4">
            <a href="#top" aria-label="R A J HYDRAULIC" className="inline-block mb-4">
              <HydraulicLogo />
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm mb-5">
              Trusted mechanical engineering and hydraulic repair specialists serving contractors, rice mills, farmers, fleets, and factories across the Nabadwip–Bardhaman belt.
            </p>
            <a
              href={getWhatsAppUrl('Hello R A J HYDRAULIC, I have a repair enquiry.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp: {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>

          {/* Quick Service Links */}
          <div className="lg:col-span-4">
            <h3 className="font-display font-bold text-lg text-white mb-4">Services</h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-slate-400 hover:text-amber-400 transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Operating Hours */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display font-bold text-lg text-white">
              Workshop &amp; Hours
            </h3>

            <div className="flex items-start gap-2.5 text-sm">
              <Phone className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
              <a
                href={BUSINESS_INFO.phoneHref}
                className="text-white hover:text-amber-400 font-semibold font-mono-tech transition-colors"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>

            <div className="flex items-start gap-2.5 text-sm text-slate-400">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                {BUSINESS_INFO.addressLine1}, {BUSINESS_INFO.addressLine2}, {BUSINESS_INFO.addressLine3}
              </p>
            </div>

            <div className="flex items-start gap-2.5 text-sm text-slate-400">
              <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-mono-tech text-slate-200">{BUSINESS_INFO.hoursWeekday}</p>
                <p className="text-amber-400 mt-0.5">{BUSINESS_INFO.hoursClosed}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {year} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>Nadanghat More, Dakshinbati, West Bengal 713519</p>
        </div>
      </div>
    </footer>
  );
};
