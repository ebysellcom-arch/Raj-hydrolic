export const BUSINESS_INFO = {
  name: 'R A J HYDRAULIC',
  tagline: 'Mechanical Engineering & Hydraulic Repair Specialist',
  phoneDisplay: '+91 85099 51991',
  phoneShort: '085099 51991',
  phoneHref: 'tel:+918509951991',
  whatsappNumber: '918509951991',
  addressFull:
    'Nimtala Bazar, Nadanghat More, Nabadwip–Bardhaman Road (near Kishan Mandi, beside Marich Cafe), Dakshinbati / Chak Shanjandi area, West Bengal 713519',
  addressLine1: 'Nimtala Bazar, Nadanghat More, Nabadwip–Bardhaman Road',
  addressLine2: 'Near Kishan Mandi, beside Marich Cafe',
  addressLine3: 'Dakshinbati / Chak Shanjandi area, West Bengal 713519',
  hoursFull: 'Saturday – Thursday: 9:30 AM – 8:00 PM | Friday: Closed',
  hoursWeekday: 'Saturday – Thursday: 9:30 AM – 8:00 PM',
  hoursClosed: 'Friday: Closed',
  mapQuery: 'Nadanghat More, Nabadwip Bardhaman Road, West Bengal 713519, India',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Nadanghat+More,+Nabadwip+Bardhaman+Road,+West+Bengal+713519,+India',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Nadanghat+More,+Nabadwip+Bardhaman+Road,+West+Bengal+713519,+India',
};

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${BUSINESS_INFO.whatsappNumber}`;
  if (!message) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const HERO_IMAGE = '/src/assets/images/hero_hydraulic_workshop_1798477768131.jpg';

export type ServiceCategory = 'all' | 'hydraulics' | 'machining';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  summary: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  whatsappMessage: string;
  featured?: boolean;
  isBanner?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'hydraulic-cylinder-repair',
    number: '01',
    title: 'Hydraulic Cylinder Repair & Rebuild',
    category: 'hydraulics',
    summary:
      'Complete overhaul, rod straightening/chroming, honing, and heavy-duty seal kit replacement to stop leaks and restore pressure.',
    highlights: ['Rod straightening & chrome finish', 'Cylinder tube honing', 'Heavy-duty seal kit replacement'],
    image: '/src/assets/images/service_cylinder_rebuild_1798477767801.jpg',
    imageAlt: 'Disassembled steel hydraulic cylinder with mirror-chrome piston rod and seal kit on workbench',
    whatsappMessage:
      'Hello R A J HYDRAULIC, I need an enquiry for Hydraulic Cylinder Repair & Rebuild. I can share part photos here.',
    featured: true,
  },
  {
    id: 'hydraulic-pump-motor',
    number: '02',
    title: 'Hydraulic Pump & Motor Servicing',
    category: 'hydraulics',
    summary:
      'Troubleshooting, refurbishment, and precision testing for gear, vane, and piston pumps/motors.',
    highlights: ['Gear, vane & piston units', 'Wear plate & rotor refurbishment', 'Bench pressure testing'],
    image: '/src/assets/images/service_pump_motor_1798477768129.jpg',
    imageAlt: 'Disassembled axial piston hydraulic pump showing bronze rotor barrel and cast iron housing',
    whatsappMessage:
      'Hello R A J HYDRAULIC, I need servicing/repair for a Hydraulic Pump or Motor. Please advise next steps.',
  },
  {
    id: 'custom-mechanical-engineering',
    number: '03',
    title: 'Custom Mechanical Engineering & Fabrication',
    category: 'machining',
    summary:
      'Precision machining, lathe work, structural repairs, and custom part fabrication for industrial and agricultural equipment.',
    highlights: ['Precision lathe turning', 'Bushing, pin & shaft making', 'Heavy structural welding repairs'],
    image: '/src/assets/images/service_lathe_machining_1798477767756.jpg',
    imageAlt: 'Heavy-duty metal lathe machining a steel hydraulic shaft in the engineering workshop',
    whatsappMessage:
      'Hello R A J HYDRAULIC, I have a Custom Mechanical Engineering / Lathe Fabrication requirement.',
  },
  {
    id: 'hose-valve-seal',
    number: '04',
    title: 'Hydraulic Hose, Valve & Seal Solutions',
    category: 'hydraulics',
    summary:
      'High-pressure hose assembly, directional control valve servicing, and leak diagnostics.',
    highlights: ['High-pressure braided hoses', 'Directional control valves', 'O-ring & seal leak diagnostics'],
    image: '/src/assets/images/workshop_hose_valve_1798477769023.jpg',
    imageAlt: 'High-pressure braided hydraulic hose assemblies beside a control valve block and pressure gauge',
    whatsappMessage:
      'Hello R A J HYDRAULIC, I need Hydraulic Hose, Valve or Seal replacement support.',
  },
  {
    id: 'heavy-equipment-hydraulics',
    number: '05',
    title: 'Heavy Equipment & Earthmover Hydraulics',
    category: 'machining',
    summary:
      'Specialized hydraulic maintenance for JCBs, excavators, tractors, loaders, and tipper trucks.',
    highlights: ['Boom, arm & bucket rams', 'Tractor & harvester hydraulics', 'Tipper hoist & crane systems'],
    image: '/src/assets/images/service_heavy_earthmover_1798477769918.jpg',
    imageAlt: 'Heavy-duty yellow excavator boom and chrome hydraulic cylinders in a service yard',
    whatsappMessage:
      'Hello R A J HYDRAULIC, I need hydraulic repair for my heavy equipment / earthmover / tractor.',
  },
  {
    id: 'preventive-maintenance',
    number: '06',
    title: 'Preventive Maintenance & Breakdown Diagnostics',
    category: 'hydraulics',
    summary:
      'Routine system pressure checks and fault finding across Dakshinbati, Nadanghat, Nabadwip, and Bardhaman.',
    highlights: ['System pressure verification', 'Oil & seal wear inspections', 'Rapid breakdown fault finding'],
    whatsappMessage:
      'Hello R A J HYDRAULIC, I would like to schedule a Preventive Maintenance or Breakdown Diagnosis check.',
    isBanner: true,
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const RECOVERY_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Call or WhatsApp Part Photos',
    description:
      'Message 085099 51991 with a quick photo of your cylinder, pump, hose, or damaged part—or visit our workshop near Kishan Mandi, Nadanghat More.',
  },
  {
    step: '02',
    title: 'Precision Diagnosis & Transparent Quote',
    description:
      'We inspect seals, rods, barrels, pumps, and machining tolerances first, then share a clear estimate and turnaround schedule before work begins.',
  },
  {
    step: '03',
    title: 'Heavy-Duty Repair & Testing',
    description:
      'Every rebuild, weld, and lathe-machined part is reassembled with durable components and pressure-tested for long service life under demanding loads.',
  },
];

export const WHY_CHOOSE_POINTS = [
  {
    title: '5.0-Rated Local Engineering',
    detail: 'Trusted by machine operators, contractors, rice mill owners, and transport fleets across the Nabadwip–Bardhaman belt.',
  },
  {
    title: 'Fast Turnaround, Less Downtime',
    detail: 'Direct workshop access on Nabadwip–Bardhaman Road so urgent repairs move from diagnosis to assembly without unnecessary delays.',
  },
  {
    title: 'In-House Lathe & Hydraulic Bay',
    detail: 'Combine hydraulic seal/pump repairs with precision shaft machining, bushing, and custom structural fabrication under one roof.',
  },
  {
    title: 'Built for Heavy-Duty Loads',
    detail: 'Proper clearances, clean assembly, and quality replacement seals engineered to stop repeat oil leaks and pressure drops.',
  },
];

export interface IndustryItem {
  id: string;
  title: string;
  machinery: string;
  description: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'construction',
    title: 'Construction & Earthmoving',
    machinery: 'Excavators · Backhoe Loaders · Cranes',
    description: 'Boom, stick, bucket, and stabilizer cylinders, swing motors, control valves, and high-pressure hoses.',
  },
  {
    id: 'agriculture',
    title: 'Agriculture & Agro-Processing',
    machinery: 'Tractors · Harvesters · Rice Mills',
    description: 'Lift rams, steering cylinders, hydraulic power packs, custom shafts, and mill mechanical fabrication.',
  },
  {
    id: 'transport',
    title: 'Transport & Commercial Fleets',
    machinery: 'Hydraulic Tippers · Lifts · Tailgates',
    description: 'Telescopic tipping cylinders, PTO gear pumps, relief valves, hose crimping, and structural mounts.',
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing & Industrial Plants',
    machinery: 'Hydraulic Presses · Material Handling',
    description: 'Industrial press ram rebuilds, vane and piston pumps, manifolds, seal kits, and precision lathe work.',
  },
];

export const INQUIRY_PART_TYPES = [
  'Hydraulic Cylinder',
  'Hydraulic Pump/Motor',
  'Mechanical Fabrication',
  'Seal/Hose Replacement',
  'Other',
];

export const TRUST_STRIP_ITEMS = [
  'Fast Turnaround',
  'Heavy-Duty Precision',
  'Local Workshop Support',
  'Open 6 Days (9:30 AM – 8:00 PM)',
];
