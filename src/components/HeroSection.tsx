import React from 'react';
import {MessageCircle, Phone, Star} from 'lucide-react';
import {BUSINESS_INFO, HERO_IMAGE, TRUST_STRIP_ITEMS, getWhatsAppUrl} from '../data/siteData';
import {SafeImage} from './SafeImage';

export const HeroSection: React.FC = () => {
  const whatsappPhotoHref = getWhatsAppUrl(
    'Hello R A J HYDRAULIC, I am sending a photo of my hydraulic/mechanical part for repair assessment and a quote.'
  );

  return (
    <section
      id="top"
      className="relative bg-[#0F172A] text-slate-100 overflow-hidden border-b border-slate-800"
    >
      {/* Full-bleed background photography with measured dark scrim */}
      <div className="absolute inset-0">
        <SafeImage
          src={HERO_IMAGE}
          alt="Heavy-duty hydraulic cylinder and chrome piston rod on a precision steel workbench at R A J HYDRAULIC"
          loading="eager"
          fallbackLabel="R A J HYDRAULIC WORKSHOP"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/95 via-[#0F172A]/82 to-[#0F172A]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-[#0F172A]/35"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 md:pt-20 md:pb-16 lg:pt-24 lg:pb-20">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <p className="inline-flex items-center gap-2 text-sm font-medium text-amber-400 tracking-wide mb-5">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400 shrink-0" aria-hidden="true" />
            <span>5.0 ★ Rated Mechanical &amp; Hydraulic Engineers | Bardhaman &amp; Nabadwip</span>
          </p>

          {/* Headline */}
          <h1 className="font-display font-extrabold text-[clamp(2.5rem,5.2vw,4.25rem)] leading-[1.03] tracking-tight text-white mb-6">
            Precision Hydraulic Repairs &amp; Mechanical Engineering That Keep Your Machinery Running.
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-lg lg:text-xl text-slate-200 leading-relaxed max-w-2xl mb-8">
            Fast turnaround on hydraulic cylinder rebuilds, pump &amp; motor servicing, seal replacements, and heavy mechanical repairs at Nadanghat More.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-md bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-slate-950 font-bold text-base transition-colors duration-150 whitespace-nowrap shrink-0 font-mono-tech"
            >
              <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Call Now: {BUSINESS_INFO.phoneShort}</span>
            </a>

            <a
              href={whatsappPhotoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-md bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-semibold text-base transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Send Part Photo on WhatsApp</span>
            </a>
          </div>

          {/* Direct Workshop Landmark Reference */}
          <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
            Nimtala Bazar, Nadanghat More, Nabadwip–Bardhaman Road (near Kishan Mandi, beside Marich Cafe), West Bengal 713519.
          </p>
        </div>
      </div>

      {/* Trust Strip */}
      <div className="relative z-10 border-t border-slate-700/80 bg-[#0B1222]/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-2.5 gap-x-6">
            {TRUST_STRIP_ITEMS.map((item, idx) => (
              <div
                key={item}
                className={`flex items-center gap-3 text-sm font-medium text-slate-200 ${
                  idx > 0 ? 'lg:border-l lg:border-slate-700/70 lg:pl-6' : ''
                }`}
              >
                <span className="font-mono-tech text-xs text-amber-400">
                  0{idx + 1}
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
