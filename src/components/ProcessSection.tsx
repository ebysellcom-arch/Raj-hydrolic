import React from 'react';
import {CheckCircle2, MessageCircle, Phone} from 'lucide-react';
import {
  BUSINESS_INFO,
  RECOVERY_STEPS,
  WHY_CHOOSE_POINTS,
  getWhatsAppUrl,
} from '../data/siteData';

export const ProcessSection: React.FC = () => {
  const waHref = getWhatsAppUrl(
    'Hello R A J HYDRAULIC, I have a machinery breakdown and want to share part photos for a fast quote.'
  );

  return (
    <section
      id="why-choose-us"
      className="bg-[#0F172A] text-slate-100 py-16 md:py-24 border-y border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 3-Step Fast Breakdown Recovery */}
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-amber-400 mb-2">
            Fast Breakdown Recovery
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2rem,3.8vw,3rem)] text-white leading-[1.06] tracking-tight">
            From Breakdown Photo to Pressure-Tested Repair in 3 Clear Steps
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 lg:mb-20">
          {RECOVERY_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-[#1E293B] border border-slate-700/80 rounded-lg p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-700/80">
                  <span className="font-display font-extrabold text-4xl text-amber-400 leading-none font-mono-tech">
                    {item.step}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    Step {Number(item.step)} of 3
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl text-white leading-snug mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-300 text-[15px] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Why Choose Us Row */}
        <div className="pt-12 border-t border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-amber-400 mb-2">Why Choose Us</p>
            <h3 className="font-display font-extrabold text-[clamp(1.85rem,3vw,2.5rem)] text-white leading-tight mb-4">
              Built for Machine Operators, Fleet Owners &amp; Local Industry
            </h3>
            <p className="text-slate-300 text-[15px] leading-relaxed mb-6">
              When a hydraulic ram leaks or a pump loses pressure mid-job, every idle hour costs money. R A J HYDRAULIC combines straightforward pricing with hands-on mechanical skill right at Nadanghat More.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors whitespace-nowrap shrink-0 font-mono-tech"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call: {BUSINESS_INFO.phoneShort}</span>
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp Photo</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
            {WHY_CHOOSE_POINTS.map((point) => (
              <div key={point.title} className="border-t border-slate-800 pt-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-amber-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-display font-bold text-xl text-white mb-1.5">
                      {point.title}
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {point.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
