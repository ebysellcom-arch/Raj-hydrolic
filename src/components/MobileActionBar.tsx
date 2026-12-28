import React from 'react';
import {MessageCircle, Phone} from 'lucide-react';
import {BUSINESS_INFO, getWhatsAppUrl} from '../data/siteData';

export const MobileActionBar: React.FC = () => {
  const whatsappPhotoHref = getWhatsAppUrl(
    'Hello R A J HYDRAULIC, I am sharing a photo of my hydraulic/mechanical part for repair.'
  );

  return (
    <div
      role="region"
      aria-label="Quick contact actions"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 grid grid-cols-2 border-t border-slate-700 bg-[#0F172A] shadow-2xl"
    >
      <a
        href={BUSINESS_INFO.phoneHref}
        className="flex items-center justify-center gap-2 py-3.5 px-2 bg-amber-500 active:bg-amber-600 text-slate-950 font-bold text-xs sm:text-sm whitespace-nowrap font-mono-tech"
      >
        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Call {BUSINESS_INFO.phoneShort}</span>
      </a>
      <a
        href={whatsappPhotoHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 py-3.5 px-2 bg-emerald-600 active:bg-emerald-700 text-white font-bold text-xs sm:text-sm whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>WhatsApp Photo</span>
      </a>
    </div>
  );
};
