const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export interface BusinessVertical {
  id: string;
  index: string;
  letter: string;
  shortLabel: string;
  title: string;
  standardFocus: string;
  summary: string;
  services: string[];
  image: string;
  imageAlt: string;
}

export interface IndustrySector {
  id: string;
  name: string;
  context: string;
}

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface Differentiator {
  title: string;
  description: string;
}

export interface PartnershipCorridor {
  id: string;
  region: string;
  hubCity: string;
  focus: string;
  transferDetail: string;
  coords: { x: number; y: number };
}

export const COMPANY = {
  name: 'ABRACORE GLOBAL PRIVATE LIMITED',
  shortName: 'Abracore Global',
  tagline: 'Building Safer Industries. Enabling Smarter Operations. Delivering Sustainable Solutions.',
  email: '[Official Company Email]',
  phone: '[Official Contact Number]',
  office: '[Registered Office Address]',
  website: '[Official Website]',
  copyright: '© 2026 ABRACORE GLOBAL PRIVATE LIMITED. All Rights Reserved.',
};

export const HERO_CONTENT = {
  headline: 'Integrated Safety, Engineering & Industrial Solutions',
  description:
    'ABRACORE GLOBAL PRIVATE LIMITED is an emerging Indian industrial-solutions company supporting heavy industries through integrated Health, Safety & Environment (HSE), engineering, industrial technology, and project support.',
  subDescription:
    'We bridge the gap between industrial challenges and engineered solutions by combining technical expertise, technology partnerships, and a practical understanding of industrial operations to elevate safety, efficiency, and sustainable value.',
  image: asset('images/maksym-kaharlytskyi-u13zBF4r56A-unsplash.jpg'),
  imageAlt: 'Industrial petrochemical and refinery columns illuminated at twilight',
  commitments: [
    'Safety-driven solutions',
    'Engineering excellence',
    'Technology-led innovation',
    'Reliable partnerships',
    'Customer-focused execution',
  ],
};

export const ABOUT_CONTENT = {
  kicker: 'About Us',
  heading: 'About Abracore Global',
  leadStatement:
    "Established with a clear vision to become a trusted partner in industrial safety, engineering, and technology-driven solutions across India's industrial ecosystem.",
  pillars: ['Safety.', 'Innovation.', 'Excellence.'],
  paragraphs: [
    "We serve India's industrial ecosystem by providing specialised consulting, technical support, engineering solutions, and direct access to advanced industrial technologies.",
    'Sustainable industrial growth requires a strong safety culture, robust engineering practices, adoption of emerging technologies, and responsible execution.',
    'Through strategic collaborations with technology providers, engineering organisations, and industry specialists, we bring globally relevant solutions to Indian industries, creating long-term value through professionalism, transparency, and dependable service delivery.',
  ],
  image: asset('images/red-shuheart-Wb4vcBqyGT8-unsplash.jpg'),
  imageAlt: 'Heavy industrial tank farm and petrochemical processing infrastructure at dusk',
};

export const PHILOSOPHY_BANNER = {
  headline: 'Safety. Innovation. Excellence.',
  subCopy:
    'Three fundamental principles guiding every audit, engineering coordination mandate, technology integration, and partner engagement.',
  image: asset('images/philosophy-banner.jpg'),
  imageAlt: 'Aerial panorama of an integrated petrochemical, power, and manufacturing complex at dusk',
};

export const BUSINESS_VERTICALS: BusinessVertical[] = [
  {
    id: 'vertical-hse',
    index: '01',
    letter: 'A',
    shortLabel: 'HSE & Safety Consulting',
    title: 'HSE & Safety Consulting',
    standardFocus: 'OISD, ISO 45001 & Process Safety Management',
    summary:
      'Supporting industries in strengthening safety management systems, improving safety culture, and achieving operational excellence.',
    services: [
      'Industrial safety audits and assessments',
      'Safety culture improvement programmes',
      'Process safety management support',
      'Fire and industrial safety systems',
      'HSE training and capacity building',
      'Safety management system development',
      'Risk assessment and hazard identification',
      'Compliance and safety performance evaluation',
    ],
    image: asset('images/vertical-hse.jpg'),
    imageAlt: 'Industrial safety engineer inspecting stainless-steel refinery safety valves',
  },
  {
    id: 'vertical-epc',
    index: '02',
    letter: 'B',
    shortLabel: 'Engineering & EPC',
    title: 'Engineering & EPC Solutions',
    summary:
      'Facilitating engineering and project-related solutions through technical expertise, strategic partnerships, and professional project support.',
    standardFocus: 'Multidisciplinary EPC & Project Coordination',
    services: [
      'Engineering consultancy and project support',
      'Industrial infrastructure solutions',
      'Project management and technical coordination',
      'Engineering and procurement support',
      'EPC partnerships and execution support',
      'Industrial project development',
    ],
    image: asset('images/michael-pointner-7U4bTHtvTg8-unsplash.jpg'),
    imageAlt: 'Heavy structural steel process towers and industrial EPC infrastructure',
  },
  {
    id: 'vertical-digital',
    index: '03',
    letter: 'C',
    shortLabel: 'Safety Tech & Digitalisation',
    title: 'Safety Technology & Digitalisation',
    standardFocus: 'AI Risk Telemetry, IoT & UAV Inspection',
    summary:
      'Recognising technology as a key enabler of safer and smarter industrial operations through continuous real-time risk monitoring and autonomous inspection.',
    services: [
      'AI-enabled safety monitoring',
      'IoT-based industrial safety solutions',
      'Smart surveillance and monitoring systems',
      'Drone-based industrial inspection solutions',
      'Digital safety management systems',
      'Real-time risk monitoring technologies',
      'Advanced industrial safety solutions',
    ],
    image: asset('images/vertical-digital.jpg'),
    imageAlt: 'Optical and thermal industrial inspection drone surveying an elevated refinery tower',
  },
  {
    id: 'vertical-products',
    index: '04',
    letter: 'D',
    shortLabel: 'Products & Representation',
    title: 'Industrial Products & Technology Representation',
    standardFocus: 'Certified Fire, Gas & Process Hardware OEMs',
    summary:
      'Connecting industries with innovative products and specialised technologies from reputed domestic and international manufacturers.',
    services: [
      'Industrial safety equipment',
      'Fire detection and protection technologies',
      'Gas detection and monitoring systems',
      'Specialised industrial products',
      'Global technology partnerships',
      'Product sourcing and technical representation',
    ],
    image: asset('images/vertical-products.jpg'),
    imageAlt: 'Precision stainless-steel gas detection instrumentation and safety valve manifold skid',
  },
];

export const INDUSTRIES_INTRO =
  'ABRACORE GLOBAL delivers specialised solutions across a wide spectrum of industrial sectors, understanding sector-specific challenges and aligning every intervention with operational requirements, safety expectations, and business objectives.';

export const INDUSTRIES: IndustrySector[] = [
  {
    id: 'oil-gas',
    name: 'Oil & Gas',
    context: 'Upstream, midstream & terminal integrity',
  },
  {
    id: 'refineries',
    name: 'Petroleum Refineries',
    context: 'Turnaround safety, PSM & hazard containment',
  },
  {
    id: 'petrochemicals',
    name: 'Petrochemicals',
    context: 'High-pressure process monitoring & gas detection',
  },
  {
    id: 'fertilisers',
    name: 'Fertilisers and Chemicals',
    context: 'Hazardous material handling & emergency readiness',
  },
  {
    id: 'power',
    name: 'Power Generation',
    context: 'Thermal, captive & utility grid infrastructure',
  },
  {
    id: 'steel',
    name: 'Steel and Metals',
    context: 'High-temperature plant safety & heavy EPC support',
  },
  {
    id: 'manufacturing',
    name: 'Industrial Manufacturing',
    context: 'Plant compliance, automation & HSE systems',
  },
  {
    id: 'infrastructure',
    name: 'Infrastructure and EPC',
    context: 'Project coordination, engineering & site safety',
  },
  {
    id: 'psu',
    name: 'Government and Public Sector Undertakings',
    context: 'Compliant procurement, governance & national assets',
  },
];

export const APPROACH_INTRO =
  'At ABRACORE GLOBAL, every industrial challenge requires a practical, reliable, and technology-oriented solution built on five disciplined pillars.';

export const APPROACH_STEPS: ApproachStep[] = [
  {
    step: '01',
    title: 'Understand',
    description: 'Identify customer requirements and operational challenges.',
    deliverable: 'Site Discovery & Operational Baseline',
  },
  {
    step: '02',
    title: 'Assess',
    description: 'Evaluate technical, safety and operational requirements.',
    deliverable: 'Gap Audit, Risk Matrix & Feasibility Brief',
  },
  {
    step: '03',
    title: 'Innovate',
    description: 'Identify suitable technologies and engineering solutions.',
    deliverable: 'Solution Architecture & OEM Technology Fit',
  },
  {
    step: '04',
    title: 'Collaborate',
    description: 'Work with qualified technology partners, specialists and implementation agencies.',
    deliverable: 'Integrated Partner & EPC Mobilisation',
  },
  {
    step: '05',
    title: 'Deliver',
    description: 'Focus on quality, reliability, accountability and customer satisfaction.',
    deliverable: 'Commissioned Execution & Lifecycle Governance',
  },
];

export const PARTNERSHIPS_CONTENT = {
  kicker: 'Global Technology Partnerships',
  heading: 'Connecting Global Technologies with Indian Industries',
  paragraphs: [
    'The future of industrial development will be shaped by innovation, digitalisation, and advanced technologies.',
    'ABRACORE GLOBAL establishes strategic associations with international technology companies, specialised solution providers, and engineering organisations to facilitate the introduction and deployment of globally relevant technologies in the Indian industrial sector.',
    'We build partnerships anchored in technical excellence, mutual trust, and long-term business opportunities.',
  ],
  corridors: [
    {
      id: 'europe',
      region: 'Europe / DACH',
      hubCity: 'Frankfurt & Zurich',
      focus: 'Process Safety Instrumentation & SIL Systems',
      transferDetail:
        'Bringing ATEX/IECEx-certified process safety instrumentation, hazard containment engineering, and European audit methodologies to Indian refineries and chemical complexes.',
      coords: { x: 486, y: 122 },
    },
    {
      id: 'north-america',
      region: 'North America',
      hubCity: 'Houston & Calgary',
      focus: 'AI/IoT Risk Analytics & Gas Detection OEMs',
      transferDetail:
        'Connecting North American predictive safety analytics, real-time telemetry platforms, and continuous gas detection hardware into upstream, midstream, and petrochemical facilities.',
      coords: { x: 212, y: 168 },
    },
    {
      id: 'east-asia',
      region: 'East Asia',
      hubCity: 'Tokyo & Seoul',
      focus: 'Autonomous Inspection & Industrial Robotics',
      transferDetail:
        'Deploying high-precision drone inspection workflows, thermal monitoring cameras, and automated plant surveillance for zero-downtime asset integrity.',
      coords: { x: 778, y: 162 },
    },
    {
      id: 'middle-east',
      region: 'Middle East',
      hubCity: 'Abu Dhabi & Jubail',
      focus: 'Refinery Turnaround & EPC Alliances',
      transferDetail:
        'Sharing large-scale refinery shutdown safety practices, fire protection engineering, and EPC execution frameworks across joint energy infrastructure corridors.',
      coords: { x: 562, y: 196 },
    },
  ] as PartnershipCorridor[],
};

export const DIFFERENTIATORS: Differentiator[] = [
  {
    title: 'Integrated Solutions',
    description: 'A comprehensive approach to safety, engineering and industrial requirements.',
  },
  {
    title: 'Technology Orientation',
    description: 'Focus on innovative and emerging industrial technologies.',
  },
  {
    title: 'Industry Understanding',
    description: 'Solutions designed around the practical needs of industrial operations.',
  },
  {
    title: 'Strategic Partnerships',
    description: 'Collaboration with specialised domestic and international technology providers.',
  },
  {
    title: 'Professional Governance',
    description: 'Commitment to transparency, accountability and ethical business practices.',
  },
  {
    title: 'Customer Focus',
    description: 'Long-term relationships built on reliability and mutual trust.',
  },
];

export const VISION_MISSION = {
  vision: {
    label: 'Our Vision',
    statement:
      'To emerge as a trusted and recognised provider of integrated industrial safety, engineering and technology solutions, contributing to safer, smarter and sustainable industrial growth.',
  },
  mission: {
    label: 'Our Mission',
    statement:
      'To deliver value-driven industrial solutions through technical excellence, innovation, strategic partnerships and a steadfast commitment to safety, quality and customer satisfaction.',
  },
};

export const INQUIRY_TYPES = [
  'HSE & Safety Consulting',
  'Engineering & EPC',
  'Safety Tech / Digitalisation',
  'Product Sourcing & OEM Partnership',
] as const;

export type InquiryType = (typeof INQUIRY_TYPES)[number];

export interface InquiryPrefill {
  inquiryType: InquiryType;
  message: string;
  nonce: number;
}

export const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Solutions', href: '#solutions' },
  { label: 'Facility Blueprint', href: '#facility-blueprint' },
  { label: 'Industries', href: '#industries' },
  { label: 'Our Approach', href: '#approach' },
  { label: 'Global Partnerships', href: '#partnerships' },
  { label: 'Solution Configurator', href: '#configurator' },
  { label: 'Contact Us', href: '#contact' },
];
