import React from 'react';
import {Factory, HardHat, Tractor, Truck} from 'lucide-react';
import {INDUSTRIES} from '../data/siteData';

const ICON_MAP: Record<string, React.ComponentType<{className?: string}>> = {
  construction: HardHat,
  agriculture: Tractor,
  transport: Truck,
  manufacturing: Factory,
};

export const IndustriesSection: React.FC = () => {
  return (
    <section id="industries" className="bg-[#F8FAFC] text-slate-900 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-amber-600 mb-2">
            Industries &amp; Machinery Served
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2rem,3.8vw,3rem)] text-slate-900 leading-[1.06] tracking-tight">
            Supporting Core Fleets &amp; Operations Across West Bengal
          </h2>
          <p className="mt-3 text-slate-600 text-base leading-relaxed">
            Whether you run earthmoving machinery on site, rice mill equipment, agricultural tractors, or commercial tipper trucks, we repair the cylinders, pumps, and machined parts that keep you moving.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INDUSTRIES.map((industry) => {
            const Icon = ICON_MAP[industry.id] || Factory;
            return (
              <div
                key={industry.id}
                className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between transition-colors duration-150 hover:border-amber-500/70"
              >
                <div>
                  <div className="w-12 h-12 rounded-md bg-[#0F172A] text-amber-400 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>

                  <h3 className="font-display font-bold text-2xl text-slate-900 leading-tight mb-2">
                    {industry.title}
                  </h3>

                  <p className="text-xs font-semibold text-amber-700 mb-3">
                    {industry.machinery}
                  </p>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {industry.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
