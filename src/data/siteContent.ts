export type SectorFilter = 'all' | 'civil' | 'military';
export type RoleCategory = 'all' | 'consultancy' | 'engineering' | 'delivery';

export interface ServiceItem {
  number: string;
  title: string;
  sector: string;
  summary: string;
  deliverables: string[];
}

export interface SolutionItem {
  id: string;
  title: string;
  sector: 'civil' | 'military';
  sectorLabel: string;
  domain: string;
  summary: string;
  details: string;
  outcomes: string[];
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface CareerRole {
  id: string;
  title: string;
  category: Exclude<RoleCategory, 'all'>;
  categoryLabel: string;
  arrangement: string;
  engagement: string;
  summary: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_atc_tower_1796500910715.jpg';
export const CAREERS_IMAGE = '/src/assets/images/careers_consultancy_team_1796500912148.jpg';

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'ATM & Airport Consultancy',
    sector: 'Civil · Military · ANSP',
    summary:
      'Strategic and operational advisory for Air Navigation Service Providers, Civil Aviation Authorities, and military or commercial airport operators planning future-oriented airspace and airfield transitions.',
    deliverables: [
      'Airspace architecture & operational concept design',
      'Regulatory alignment with CAA & ICAO standards',
      'Civil-military coordination & dual-use feasibility',
    ],
  },
  {
    number: '02',
    title: 'Business Management & Analysis',
    sector: 'Operational Efficiency · Strategy',
    summary:
      'Structured operational analysis, institutional transformation, and commercial modelling to improve cost efficiency across air navigation and terminal operations.',
    deliverables: [
      'Cost-efficiency & business case modelling',
      'Operational performance & capacity benchmarking',
      'Stakeholder governance & process restructuring',
    ],
  },
  {
    number: '03',
    title: 'Project & Programme Management',
    sector: 'End-to-End Delivery · Infrastructure',
    summary:
      'Hands-on leadership across complex ATM modernization and airport infrastructure programmes, maintaining schedule discipline, safety assurance, and stakeholder alignment.',
    deliverables: [
      'Full lifecycle programme governance & risk control',
      'Multi-vendor procurement & transition planning',
      'Operational readiness & commissioning oversight',
    ],
  },
  {
    number: '04',
    title: 'Design, Software Development, Test & Integration',
    sector: 'Systems Engineering · ATC Tooling',
    summary:
      'Specialized system architecture, bespoke aviation software engineering, and rigorous verification and validation testing for mission-critical ATC and airport environments.',
    deliverables: [
      'ATM software development & interface engineering',
      'System integration & acceptance testing suites',
      'Safety-critical verification & operational cutover',
    ],
  },
  {
    number: '05',
    title: 'Resource Management',
    sector: 'Contract · Permanent Placement',
    summary:
      'Targeted deployment of vetted ATM specialists, systems engineers, and operational SMEs on a contract or permanent basis to reinforce client delivery teams.',
    deliverables: [
      'Contract engineering & operational SME placement',
      'Permanent specialist recruitment for ANSPs & airports',
      'Multinational deployment aligned to regional practices',
    ],
  },
];

export const SOLUTIONS: SolutionItem[] = [
  {
    id: 'atm-modernization',
    title: 'Integrated Civil & Military ATM Modernization',
    sector: 'civil',
    sectorLabel: 'Civil & Dual-Use',
    domain: 'Airspace & En-Route Operations',
    summary:
      'End-to-end operational blueprints and technical integration packages enabling seamless civil-military airspace coordination and higher sector throughput.',
    details:
      'Airservices UK pairs former ANSP operational controllers with systems engineers to bridge policy, airspace design, and live ATC tooling integration without disrupting active flight operations.',
    outcomes: [
      'Harmonized civil-military transition procedures',
      'Full verification coverage prior to live cutover',
      'Tailored compliance for regional CAAs and ANSPs',
    ],
    image: '/src/assets/images/solution_radar_ops_1796500910691.jpg',
    imageAlt: 'Air traffic management operations center with curved airspace monitoring screens and systems engineers',
    featured: true,
  },
  {
    id: 'airport-airside',
    title: 'Airside Capacity & Terminal Operations Architecture',
    sector: 'civil',
    sectorLabel: 'Civil Airports',
    domain: 'Runway, Taxiway & Stand Planning',
    summary:
      'Data-backed runway scheduling, taxiway flow optimization, and operational readiness frameworks built for expanding commercial hubs.',
    details:
      'From stand allocation bottlenecks to terminal-to-airfield handovers, our consultants deliver clear operational designs grounded in real airport constraints and international safety standards.',
    outcomes: [
      'Reduced taxiing delays & gate turnaround friction',
      'Actionable operational readiness & airport transfer (ORAT) plans',
      'Aligned commercial and airside stakeholder workflows',
    ],
    image: '/src/assets/images/solution_airfield_civil_1796500911823.jpg',
    imageAlt: 'Aerial view of modern commercial airport taxiways, terminal piers, and precision runway markings',
  },
  {
    id: 'defence-atc',
    title: 'Defence Airfield & Tactical ATC Systems Support',
    sector: 'military',
    sectorLabel: 'Military Aviation',
    domain: 'Defence & Sovereign Airspace',
    summary:
      'Resilient ATM system design, integration testing, and specialist engineering resourcing tailored to military airfields and joint-use corridors.',
    details:
      'We support defence aviation stakeholders with independent technical assurance, legacy system transitions, and operational SME resourcing calibrated to strict security and reliability requirements.',
    outcomes: [
      'Independent test & integration assurance',
      'Interoperability with civil national air navigation networks',
      'Cleared specialist resourcing for programme peaks',
    ],
  },
  {
    id: 'verification-suites',
    title: 'ATM Software Verification & Integration Toolkits',
    sector: 'military',
    sectorLabel: 'Civil & Military',
    domain: 'Test & Validation Engineering',
    summary:
      'Structured test harnesses, interface validation workflows, and software integration support for safety-critical air traffic control platforms.',
    details:
      'Designed by engineers experienced with European and international ANSP deployments, our test methodologies catch interface regressions early and accelerate regulatory acceptance.',
    outcomes: [
      'Repeatable acceptance testing documentation',
      'Reduced integration risk across multi-vendor systems',
      'Clear traceability from operational requirement to test pass',
    ],
  },
];

export const EXPERTISE_PILLARS = [
  {
    metric: '10+',
    unit: 'Nationalities',
    label: 'Multinational Consultancy Team',
    detail:
      'Culturally diverse specialists experienced in regional ANSP standards and local business practices across the UK, Central Europe, Africa, and international hubs.',
  },
  {
    metric: 'Civil & Mil',
    unit: 'Dual Domain',
    label: 'Regulatory & Operational Depth',
    detail:
      'Direct background across Civil Aviation Authorities (CAAs), Air Navigation Service Providers (ANSPs), and military aviation programmes.',
  },
  {
    metric: 'End-to-End',
    unit: 'Delivery',
    label: 'Concept Through Integration',
    detail:
      'Single partner covering strategic business analysis, project leadership, software development, verification testing, and specialist resourcing.',
  },
];

export const OPEN_ROLES: CareerRole[] = [
  {
    id: 'senior-atm-consultant',
    title: 'Senior ATM Operational Consultant',
    category: 'consultancy',
    categoryLabel: 'Consultancy',
    arrangement: 'Hybrid · Surrey / International Travel',
    engagement: 'Permanent or Contract',
    summary:
      'Lead airspace concept development, operational assessments, and ANSP stakeholder workshops across civil and military programmes.',
  },
  {
    id: 'atm-systems-engineer',
    title: 'ATM Systems Integration & Test Engineer',
    category: 'engineering',
    categoryLabel: 'Engineering',
    arrangement: 'Hybrid · Remote UK / Europe',
    engagement: 'Permanent or Contract',
    summary:
      'Design test harnesses, execute system acceptance verification, and validate ATC software interfaces for mission-critical deployments.',
  },
  {
    id: 'airport-programme-manager',
    title: 'Airport Infrastructure Programme Manager',
    category: 'delivery',
    categoryLabel: 'Project Delivery',
    arrangement: 'Office / Client Site · UK & Europe',
    engagement: 'Contract',
    summary:
      'Direct multi-disciplinary airside and terminal modernization schedules, commercial risk registers, and operational readiness milestones.',
  },
  {
    id: 'aviation-software-developer',
    title: 'Aviation Systems Software Developer',
    category: 'engineering',
    categoryLabel: 'Engineering',
    arrangement: 'Flexible · Mitcham / Remote',
    engagement: 'Permanent',
    summary:
      'Build and maintain analytical, flight-data processing, and integration software components supporting ATM and airport workflows.',
  },
];

export const OFFICES = [
  {
    label: 'Registered Office',
    company: 'Airservices UK Limited',
    lines: [
      'Office B11, Second Floor',
      'Sutton Business Centre, Restmor Way',
      'Wallington, Surrey, SM6 7AH',
      'England',
    ],
    postcode: 'SM6 7AH',
  },
  {
    label: 'Operational & Visiting Address',
    company: 'Airservices UK Limited',
    lines: [
      '10 Wandle Way',
      'Mitcham, Surrey',
      'CR4 4NB',
      'England',
    ],
    postcode: 'CR4 4NB',
  },
];

export const CONTACT_EMAIL = 'airservices@airservicesuk.com';
