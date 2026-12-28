import React, {useState} from 'react';
import {Menu, MessageCircle, Phone, X} from 'lucide-react';
import {BUSINESS_INFO, getWhatsAppUrl} from '../data/siteData';
import {HydraulicLogo} from './HydraulicLogo';

const NAV_LINKS = [
  {label: 'Services', href: '#services'},
  {label: 'Why Choose Us', href: '#why-choose-us'},
  {label: 'Industries Served', href: '#industries'},
  {label: 'Location & Hours', href: '#location'},
];

export const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const whatsappQuoteHref = getWhatsAppUrl(
    'Hello R A J HYDRAULIC, I would like to request a quote for hydraulic/mechanical repair.'
  );

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0F172A]/95 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Left: Brand Logo */}
        <a
          href="#top"
          aria-label="R A J HYDRAULIC Home"
          className="focus-visible:outline-amber-400 rounded-sm shrink-0"
        >
          <HydraulicLogo />
        </a>

        {/* Center: Primary Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors duration-150 whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-amber-400 hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Action Buttons */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-slate-950 font-semibold text-sm transition-colors duration-150 whitespace-nowrap shrink-0 font-mono-tech"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Call: {BUSINESS_INFO.phoneShort}</span>
          </a>
          <a
            href={whatsappQuoteHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-semibold text-sm transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp Quote</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-slate-700 text-slate-100 hover:bg-slate-800 transition-colors shrink-0"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {menuOpen && (
        <div className="lg:hidden bg-[#0F172A] border-t border-slate-800 px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 px-3 rounded-md text-base font-medium text-slate-200 hover:bg-slate-800 hover:text-amber-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-slate-800 flex flex-col sm:flex-row gap-2.5 md:hidden">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-amber-500 text-slate-950 font-semibold text-sm font-mono-tech"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call: {BUSINESS_INFO.phoneShort}</span>
            </a>
            <a
              href={whatsappQuoteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-emerald-600 text-white font-semibold text-sm"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Quote</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
