import React, {useState} from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import {BUSINESS_INFO, INQUIRY_PART_TYPES, getWhatsAppUrl} from '../data/siteData';

export const ContactLocationSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [partType, setPartType] = useState(INQUIRY_PART_TYPES[0]);
  const [issue, setIssue] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [lastMessage, setLastMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [mapType, setMapType] = useState<'roadmap' | 'satellite'>('roadmap');

  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    BUSINESS_INFO.mapQuery
  )}&t=${mapType === 'satellite' ? 'k' : ''}&z=14&ie=UTF8&iwloc=&output=embed`;

  const buildInquiryMessage = () => {
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanIssue = issue.trim();
    return [
      `Hello ${BUSINESS_INFO.name}, I would like a service inquiry:`,
      `Name: ${cleanName}`,
      `Phone / WhatsApp: ${cleanPhone}`,
      `Machinery / Part Type: ${partType}`,
      `Issue Description: ${cleanIssue}`,
    ].join('\n');
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanIssue = issue.trim();

    if (cleanName.length < 2) {
      setError('Please enter your name so our workshop knows who to reply to.');
      return;
    }

    const digits = cleanPhone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }

    if (cleanIssue.length < 5) {
      setError('Please briefly describe the issue, leak, or part requiring repair.');
      return;
    }

    setError(null);
    const formatted = buildInquiryMessage();
    setLastMessage(formatted);
    setCopied(false);

    const waUrl = getWhatsAppUrl(formatted);
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleCopyMessage = async () => {
    if (!lastMessage) {
      return;
    }
    try {
      await navigator.clipboard.writeText(lastMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="location"
      className="bg-[#0F172A] text-slate-100 py-16 md:py-24 border-t border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-amber-400 mb-2">
            Request a Quote &amp; Visit Us
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2rem,3.8vw,3rem)] text-white leading-[1.06] tracking-tight">
            Send Your Service Inquiry or Visit Our Nadanghat More Workshop
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Quick Service Inquiry Form */}
          <div className="lg:col-span-6 bg-[#1E293B] border border-slate-700/80 rounded-lg p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-2">
                Quick Service Inquiry Form
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Fill in the details below to open a pre-filled WhatsApp message directly to{' '}
                <span className="font-mono-tech text-amber-400">{BUSINESS_INFO.phoneDisplay}</span>.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-sm font-medium text-slate-200 mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    autoComplete="name"
                    required
                    className="w-full px-4 py-3 rounded-md bg-[#0F172A] border border-slate-600 text-slate-100 placeholder:text-slate-500 text-sm focus:border-amber-400 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="block text-sm font-medium text-slate-200 mb-1.5"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 98765 43210"
                    autoComplete="tel"
                    required
                    className="w-full px-4 py-3 rounded-md bg-[#0F172A] border border-slate-600 text-slate-100 placeholder:text-slate-500 text-sm font-mono-tech focus:border-amber-400 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-part"
                    className="block text-sm font-medium text-slate-200 mb-1.5"
                  >
                    Machinery / Part Type
                  </label>
                  <select
                    id="inquiry-part"
                    value={partType}
                    onChange={(e) => setPartType(e.target.value)}
                    className="w-full px-4 py-3 rounded-md bg-[#0F172A] border border-slate-600 text-slate-100 text-sm focus:border-amber-400 focus:outline-none transition-colors"
                  >
                    {INQUIRY_PART_TYPES.map((type) => (
                      <option key={type} value={type} className="bg-[#0F172A] text-slate-100">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-issue"
                    className="block text-sm font-medium text-slate-200 mb-1.5"
                  >
                    Issue Description
                  </label>
                  <textarea
                    id="inquiry-issue"
                    rows={4}
                    value={issue}
                    onChange={(e) => setIssue(e.target.value)}
                    placeholder="Describe the leak, pressure loss, machine model, or part dimensions..."
                    required
                    className="w-full px-4 py-3 rounded-md bg-[#0F172A] border border-slate-600 text-slate-100 placeholder:text-slate-500 text-sm focus:border-amber-400 focus:outline-none transition-colors resize-y"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="text-sm text-amber-300 bg-amber-950/50 border border-amber-500/40 rounded-md px-3.5 py-2.5"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-md bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-bold text-base transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Send Inquiry via WhatsApp</span>
                </button>
              </form>

              {lastMessage && (
                <div className="mt-5 p-4 rounded-md bg-[#0F172A] border border-emerald-500/50 text-sm text-slate-200">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <p className="font-semibold text-emerald-400">
                      Inquiry ready for WhatsApp (+91 85099 51991)
                    </p>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-amber-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy text</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-slate-400 mb-3">
                    If WhatsApp didn&apos;t launch automatically in your browser, use the direct link below.
                  </p>
                  <a
                    href={getWhatsAppUrl(lastMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 underline"
                  >
                    <span>Open WhatsApp Chat Directly</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>

            <p className="mt-6 pt-5 border-t border-slate-700/80 text-xs text-slate-400 leading-relaxed">
              Prefer a phone call? Reach our workshop desk directly at{' '}
              <a
                href={BUSINESS_INFO.phoneHref}
                className="text-amber-400 hover:underline font-mono-tech font-medium"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
              . You can also attach part photos right inside WhatsApp after opening the chat.
            </p>
          </div>

          {/* Right Column: Workshop Contact, Location, Hours & Google Map */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="bg-[#1E293B] border border-slate-700/80 rounded-lg p-6 sm:p-8 space-y-5">
              <div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-wide">
                  {BUSINESS_INFO.name}
                </h3>
                <p className="text-sm text-amber-400 font-medium mt-0.5">
                  {BUSINESS_INFO.tagline}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-700/80">
                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-400 font-medium mb-0.5">
                      Phone / WhatsApp
                    </p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="text-base font-bold text-white hover:text-amber-400 transition-colors font-mono-tech"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 underline"
                      >
                        Chat on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-400 font-medium mb-0.5">
                      Landmark &amp; Area
                    </p>
                    <p className="text-sm text-slate-200 leading-relaxed">
                      {BUSINESS_INFO.addressFull}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-400 font-medium mb-0.5">Working Hours</p>
                    <p className="text-sm text-slate-200 font-mono-tech">
                      Sat – Thu: 9:30 AM – 8:00 PM
                    </p>
                    <p className="text-sm text-amber-300 font-medium mt-0.5">Friday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Google Map Embed */}
            <div className="bg-[#1E293B] border border-slate-700/80 rounded-lg overflow-hidden flex-1 flex flex-col">
              <div className="px-4 py-3 border-b border-slate-700/80 flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-slate-100 truncate">
                  Nadanghat More · Nabadwip–Bardhaman Road
                </span>
                <div className="inline-flex items-center p-0.5 rounded-md bg-[#0F172A] border border-slate-700 shrink-0">
                  <button
                    type="button"
                    onClick={() => setMapType('roadmap')}
                    className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                      mapType === 'roadmap'
                        ? 'bg-amber-500 text-slate-950 font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Map
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapType('satellite')}
                    className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                      mapType === 'satellite'
                        ? 'bg-amber-500 text-slate-950 font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Satellite
                  </button>
                </div>
              </div>

              <div className="relative flex-1 min-h-[280px] bg-slate-900">
                <iframe
                  title="Google Map showing R A J HYDRAULIC area at Nadanghat More, West Bengal 713519"
                  src={embedUrl}
                  className="w-full h-full min-h-[280px] border-0 block"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>

              <div className="p-4 border-t border-slate-700/80 bg-[#0F172A]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-slate-400">
                  Near Kishan Mandi, beside Marich Cafe · PIN 713519
                </p>
                <a
                  href={BUSINESS_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
