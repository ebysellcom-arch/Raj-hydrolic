import React, {useState} from 'react';
import {ArrowUpRight, Gauge, MessageCircle, Phone} from 'lucide-react';
import {
  BUSINESS_INFO,
  SERVICES,
  ServiceCategory,
  ServiceItem,
  getWhatsAppUrl,
} from '../data/siteData';
import {SafeImage} from './SafeImage';

const FILTERS: {id: ServiceCategory; label: string}[] = [
  {id: 'all', label: 'All Services'},
  {id: 'hydraulics', label: 'Hydraulics & Valves'},
  {id: 'machining', label: 'Machining & Fleet'},
];

const ServiceCard: React.FC<{service: ServiceItem; featured?: boolean}> = ({
  service,
  featured = false,
}) => {
  const waHref = getWhatsAppUrl(service.whatsappMessage);

  return (
    <article
      className={`group flex flex-col bg-white border border-slate-200 rounded-lg overflow-hidden transition-all duration-200 hover:border-amber-500/70 hover:shadow-md ${
        featured ? 'lg:col-span-2 lg:flex-row' : ''
      }`}
    >
      {/* Image */}
      {service.image && (
        <div
          className={`relative overflow-hidden bg-slate-900 ${
            featured ? 'aspect-[4/3] lg:aspect-auto lg:w-[50%] lg:shrink-0' : 'aspect-[4/3]'
          }`}
        >
          <SafeImage
            src={service.image}
            alt={service.imageAlt || service.title}
            fallbackLabel={service.title}
            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      )}

      {/* Body */}
      <div className={`flex flex-col flex-1 p-6 ${featured ? 'lg:p-8 justify-between' : ''}`}>
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
            <span className="font-mono-tech text-amber-600 font-semibold">{service.number}.</span>
            <span aria-hidden="true">·</span>
            <span>{service.category === 'hydraulics' ? 'Hydraulic Systems' : 'Engineering & Fleet'}</span>
          </div>

          <h3
            className={`font-display font-bold text-slate-900 leading-tight mb-3 ${
              featured ? 'text-3xl lg:text-[2.1rem]' : 'text-2xl'
            }`}
          >
            {service.title}
          </h3>

          <p className="text-slate-600 text-[15px] leading-relaxed mb-5">
            {service.summary}
          </p>

          <ul className="space-y-1.5 mb-6">
            {service.highlights.map((item) => (
              <li key={item} className="text-sm text-slate-700 flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-sm bg-amber-500 shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp Enquiry</span>
            <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>

          <a
            href={BUSINESS_INFO.phoneHref}
            className="text-xs font-mono-tech font-medium text-slate-500 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
          >
            Call Desk
          </a>
        </div>
      </div>
    </article>
  );
};

const DiagnosticBannerCard: React.FC<{service: ServiceItem}> = ({service}) => {
  const waHref = getWhatsAppUrl(service.whatsappMessage);

  return (
    <article className="bg-[#0F172A] text-slate-100 rounded-lg border border-slate-800 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
      <div className="lg:col-span-8 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400 mb-3">
            <span className="font-mono-tech text-amber-400 font-semibold">{service.number}.</span>
            <span aria-hidden="true">·</span>
            <span>On-Route &amp; Workshop Diagnostics</span>
          </div>

          <h3 className="font-display font-bold text-3xl lg:text-[2.25rem] text-white leading-tight mb-3">
            {service.title}
          </h3>

          <p className="text-slate-300 text-base leading-relaxed max-w-2xl mb-6">
            {service.summary}
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300 mb-8">
            {service.highlights.map((item, idx) => (
              <React.Fragment key={item}>
                {idx > 0 && (
                  <span className="text-slate-600 hidden sm:inline" aria-hidden="true">
                    /
                  </span>
                )}
                <span>{item}</span>
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp Enquiry</span>
          </a>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-slate-600 hover:border-amber-400 text-slate-100 hover:text-amber-400 font-semibold text-sm transition-colors whitespace-nowrap shrink-0 font-mono-tech"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Right Technical Schematic Panel */}
      <div className="lg:col-span-4 bg-[#1E293B] border-t lg:border-t-0 lg:border-l border-slate-700/80 p-6 sm:p-8 flex flex-col items-center justify-center text-center">
        <div className="w-28 h-28 rounded-full border border-slate-600/80 bg-[#0F172A] flex items-center justify-center mb-5">
          <svg
            viewBox="0 0 100 100"
            className="w-24 h-24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle cx="50" cy="50" r="42" stroke="#334155" strokeWidth="2" />
            <path
              d="M21 66 A33 33 0 1 1 79 66"
              stroke="#64748B"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M66 22 A33 33 0 0 1 82 56"
              stroke="#F59E0B"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Tick marks */}
            <line x1="25" y1="62" x2="31" y2="58" stroke="#94A3B8" strokeWidth="2" />
            <line x1="21" y1="44" x2="28" y2="45" stroke="#94A3B8" strokeWidth="2" />
            <line x1="34" y1="26" x2="38" y2="32" stroke="#94A3B8" strokeWidth="2" />
            <line x1="50" y1="19" x2="50" y2="26" stroke="#94A3B8" strokeWidth="2" />
            <line x1="66" y1="26" x2="62" y2="32" stroke="#F59E0B" strokeWidth="2" />
            <line x1="78" y1="44" x2="71" y2="45" stroke="#F59E0B" strokeWidth="2" />
            {/* Needle */}
            <line x1="50" y1="52" x2="70" y2="32" stroke="#F8FAFC" strokeWidth="3" strokeLinecap="round" />
            <circle cx="50" cy="52" r="5" fill="#F59E0B" />
          </svg>
        </div>
        <div className="inline-flex items-center gap-1.5 text-amber-400 text-xs font-medium mb-2">
          <Gauge className="w-4 h-4" aria-hidden="true" />
          <span>Service Coverage Belt</span>
        </div>
        <p className="text-sm font-medium text-slate-200 leading-relaxed">
          Dakshinbati · Nadanghat · Nabadwip · Bardhaman
        </p>
        <p className="text-xs text-slate-400 mt-2 font-mono-tech">
          Sat – Thu · 9:30 AM – 8:00 PM
        </p>
      </div>
    </article>
  );
};

export const ServicesSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');

  const visibleServices =
    activeFilter === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeFilter);

  const gridServices = visibleServices.filter((s) => !s.isBanner);
  const bannerService = visibleServices.find((s) => s.isBanner);

  return (
    <section id="services" className="bg-[#F8FAFC] text-slate-900 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-amber-600 mb-2">Core Services</p>
            <h2 className="font-display font-extrabold text-[clamp(2rem,3.8vw,3rem)] text-slate-900 leading-[1.06] tracking-tight">
              Heavy-Duty Hydraulic &amp; Mechanical Solutions
            </h2>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              Every job is diagnosed carefully, machined to tight tolerances, and assembled to stop leaks and restore reliable working pressure.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter workshop services"
            className="inline-flex items-center p-1 bg-slate-200/80 rounded-lg self-start md:self-auto shrink-0"
          >
            {FILTERS.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0F172A] text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gridServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              featured={activeFilter === 'all' && service.featured}
            />
          ))}
        </div>

        {/* Full-Width Diagnostic Strip */}
        {bannerService && (
          <div className="mt-6">
            <DiagnosticBannerCard service={bannerService} />
          </div>
        )}
      </div>
    </section>
  );
};
