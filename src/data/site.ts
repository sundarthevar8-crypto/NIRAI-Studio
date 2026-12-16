/* ==================================================================
   NIRAI — site content. Edit here; components read from this file.
   [Bracketed] values are placeholders for real details.
   All portfolio projects are CONCEPT work and are labelled as such.
=================================================================== */

/* ------------------------------------------------------------------
   BUSINESS CONFIGURATION — replace each [ADD …] value with the real one.
   Anything still in [square brackets] is treated as NOT CONFIGURED:
   it is never displayed as real contact info and its link is disabled.
------------------------------------------------------------------- */
export const CONFIG = {
  businessName: 'NIRAI',
  location: 'Mumbai, Maharashtra, India',
  email: '[ADD OFFICIAL EMAIL]', // e.g. 'hello@nirai.in'
  phone: '[ADD OFFICIAL PHONE]', // e.g. '+91 98200 00000'
  whatsapp: '[ADD OFFICIAL WHATSAPP NUMBER]', // digits with country code, e.g. '919820000000'
  instagram: '[ADD OFFICIAL INSTAGRAM URL]', // e.g. 'https://instagram.com/nirai.studio'
  linkedin: '[ADD OFFICIAL LINKEDIN URL]', // e.g. 'https://linkedin.com/company/nirai'
};

/** True when a config value has been filled in (not empty, not a [placeholder]). */
export const isSet = (v: string) => !!v && !/^\[.*\]$/.test(v.trim());

const digits = (v: string) => v.replace(/\D/g, '');

export const contact = {
  email: isSet(CONFIG.email) ? CONFIG.email : null,
  phone: isSet(CONFIG.phone) ? CONFIG.phone : null,
  phoneHref: isSet(CONFIG.phone) ? `tel:+${digits(CONFIG.phone)}` : null,
  /** Builds a WhatsApp link, or null when no valid number is configured (never a broken link). */
  whatsapp: (text: string) => (isSet(CONFIG.whatsapp) && digits(CONFIG.whatsapp).length >= 10 ? `https://wa.me/${digits(CONFIG.whatsapp)}?text=${encodeURIComponent(text)}` : null),
  socials: [
    { label: 'Instagram', href: CONFIG.instagram },
    { label: 'LinkedIn', href: CONFIG.linkedin },
  ].map((s) => ({ ...s, href: isSet(s.href) ? s.href : null })),
};

export const brand = {
  name: CONFIG.businessName,
  tagline: 'Designed with intent. Built to grow.',
  descriptor: 'Website design & development studio',
  city: CONFIG.location,
  cityShort: 'Mumbai, India',
};

export const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'studio', label: 'Studio' },
  { id: 'process', label: 'Process' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'contact', label: 'Contact' },
];

export const manifesto =
  'We are a new Mumbai studio that designs and builds websites for local businesses. We believe a good website is quiet, considered and relentlessly useful. We start with intent — what must this business say, and to whom — and build sites that keep working long after launch day.';

/* Primary services: website design & development comes first. */
export const services = [
  {
    n: '01',
    title: 'Website Design',
    text: 'Modern, attractive and user-friendly website layouts, designed around how your customers actually find and choose you.',
    items: ['Custom layouts', 'Mobile-first design', 'Content structure', 'Visual direction'],
  },
  {
    n: '02',
    title: 'Website Development',
    text: 'Responsive and functional websites built with HTML, CSS, JavaScript and React — fast, accessible and easy to maintain.',
    items: ['HTML, CSS & JavaScript', 'React', 'Responsive builds', 'Basic SEO & performance'],
  },
  {
    n: '03',
    title: 'Business Websites',
    text: 'Professional websites for clinics, restaurants, salons, gyms and local businesses — with WhatsApp, enquiry forms and maps built in.',
    items: ['Clinics & healthcare', 'Restaurants & cafés', 'Salons & gyms', 'Local services'],
  },
  {
    n: '04',
    title: 'E-commerce Websites',
    text: 'Online storefronts and product experiences. Advanced functionality, payments and integrations are quoted on a custom basis.',
    items: ['Product catalogues', 'Storefront design', 'Checkout UX', 'Custom quotation'],
  },
  {
    n: '05',
    title: 'UI/UX Design',
    text: 'Thoughtful digital interfaces and user experiences — clear flows, sensible structure and screens people enjoy using.',
    items: ['User flows', 'Wireframes', 'Interface design', 'Prototypes'],
  },
];

/** Secondary capabilities — offered alongside websites, never instead of them. */
export const secondaryServices = ['Brand identity', 'Logo design', 'Motion graphics', 'Social media creatives'];

export type Motif = 'verse' | 'rain' | 'leaf' | 'orbit' | 'grain' | 'arches';

export interface Project {
  id: string;
  name: string;
  sector: string;
  services: string;
  year: string;
  city: string;
  line: string; // one-line pitch
  brief: string;
  approach: string;
  outcome: string;
  motif: Motif;
  font: 'serif' | 'sans' | 'mono';
  italic?: boolean;
  palette: { bg: string; fg: string; accent: string; soft: string };
  swatches: { name: string; hex: string }[];
}

export const projects: Project[] = [
  {
    id: 'kaavya',
    name: 'Kaavya',
    sector: 'Publishing',
    services: 'Identity · Website',
    year: '2026',
    city: 'Kolkata',
    line: 'A poetry house that sets every verse like a monument.',
    brief: 'An independent publisher of Indian poetry in translation wanted an identity as considered as the books themselves.',
    approach: 'We built the identity around the line break — the most powerful tool a poet has — and turned it into a typographic system for covers, the website and readings.',
    outcome: 'A flexible editorial system: covers that need no illustration, a reading-first website and a mark built from a single stroke.',
    motif: 'verse',
    font: 'serif',
    italic: true,
    palette: { bg: '#efe7da', fg: '#2b1d16', accent: '#b8432f', soft: '#d9cbb5' },
    swatches: [
      { name: 'Folio', hex: '#EFE7DA' },
      { name: 'Ink', hex: '#2B1D16' },
      { name: 'Sindoor', hex: '#B8432F' },
      { name: 'Margin', hex: '#D9CBB5' },
    ],
  },
  {
    id: 'monsoon-labs',
    name: 'Monsoon Labs',
    sector: 'Climate tech',
    services: 'Product · Brand',
    year: '2026',
    city: 'Bengaluru',
    line: 'Rainfall intelligence for India’s farmers, made legible.',
    brief: 'A climate-data startup needed its forecasting platform to feel trustworthy to agronomists and simple for farmers on a phone.',
    approach: 'One visual language for data and brand: rain becomes vertical lines whose density carries real meaning, from the logo to every chart.',
    outcome: 'A product design system, a dashboard for field teams and a lightweight mobile view designed for low-bandwidth regions.',
    motif: 'rain',
    font: 'sans',
    palette: { bg: '#0e2a2c', fg: '#d8ece7', accent: '#6ad1b6', soft: '#1d4447' },
    swatches: [
      { name: 'Deep Water', hex: '#0E2A2C' },
      { name: 'Mist', hex: '#D8ECE7' },
      { name: 'Signal', hex: '#6AD1B6' },
      { name: 'Cloudbank', hex: '#1D4447' },
    ],
  },
  {
    id: 'chai-republic',
    name: 'Chai Republic',
    sector: 'D2C · Food & beverage',
    services: 'Packaging · E-commerce',
    year: '2025',
    city: 'Jaipur',
    line: 'Single-estate chai with the swagger of a street stall.',
    brief: 'A new direct-to-consumer tea brand wanted to feel premium without losing the warmth of a roadside chai stall.',
    approach: 'Terracotta, steam and hand-painted signage turned into a modern packaging system and a storefront that sells by smell, almost.',
    outcome: 'Tin and pouch packaging, a Shopify storefront concept and a subscription flow built around the morning ritual.',
    motif: 'leaf',
    font: 'serif',
    palette: { bg: '#c2593a', fg: '#fbeee2', accent: '#2f5d3a', soft: '#e29a72' },
    swatches: [
      { name: 'Kulhad', hex: '#C2593A' },
      { name: 'Milk', hex: '#FBEEE2' },
      { name: 'Estate', hex: '#2F5D3A' },
      { name: 'Ginger', hex: '#E29A72' },
    ],
  },
  {
    id: 'orbit',
    name: 'Orbit',
    sector: 'Electric mobility',
    services: 'App · Motion',
    year: '2025',
    city: 'Pune',
    line: 'EV charging that feels like it already knows where you’re going.',
    brief: 'An EV-charging network needed an app that makes finding, booking and paying for a charger feel effortless.',
    approach: 'Everything orbits the driver: a radial interface, a motion language of rings and a charging screen you actually want to watch.',
    outcome: 'App UX and UI, a motion identity and a launch film storyboard.',
    motif: 'orbit',
    font: 'mono',
    palette: { bg: '#111317', fg: '#e9ecef', accent: '#c6f25c', soft: '#23272e' },
    swatches: [
      { name: 'Night Road', hex: '#111317' },
      { name: 'Headlight', hex: '#E9ECEF' },
      { name: 'Charge', hex: '#C6F25C' },
      { name: 'Asphalt', hex: '#23272E' },
    ],
  },
  {
    id: 'saaj',
    name: 'Saaj',
    sector: 'Furniture',
    services: 'Identity · E-commerce',
    year: '2025',
    city: 'Ahmedabad',
    line: 'Handmade furniture, sold with the patience it was made with.',
    brief: 'A family workshop moving online wanted its craft — and its craftspeople — to be the hero.',
    approach: 'A warm, slow identity drawn from wood grain, and a store where every product page tells you who made it and how long it took.',
    outcome: 'Identity, photography direction and a storytelling-led e-commerce concept.',
    motif: 'grain',
    font: 'sans',
    palette: { bg: '#e6d6c1', fg: '#3a2a1e', accent: '#8a5a34', soft: '#cdb393' },
    swatches: [
      { name: 'Sheesham', hex: '#8A5A34' },
      { name: 'Oiled', hex: '#3A2A1E' },
      { name: 'Raw', hex: '#E6D6C1' },
      { name: 'Sawdust', hex: '#CDB393' },
    ],
  },
  {
    id: 'jharokha',
    name: 'Jharokha',
    sector: 'Architecture',
    services: 'Website · Identity',
    year: '2024',
    city: 'Udaipur',
    line: 'An architecture practice that frames the view before the building.',
    brief: 'A restoration-focused architecture practice wanted a portfolio site that felt like walking through one of its buildings.',
    approach: 'The jharokha — the framed window — became the grid. Every page is composed of openings that reveal projects as you move.',
    outcome: 'A portfolio website concept, identity refresh and a modular case-study template.',
    motif: 'arches',
    font: 'serif',
    palette: { bg: '#f1ece4', fg: '#1f2a33', accent: '#a7683f', soft: '#d6cdbf' },
    swatches: [
      { name: 'Limewash', hex: '#F1ECE4' },
      { name: 'Slate', hex: '#1F2A33' },
      { name: 'Sandstone', hex: '#A7683F' },
      { name: 'Plaster', hex: '#D6CDBF' },
    ],
  },
];

export const process = [
  { n: '01', title: 'Discover', text: 'We listen first: stakeholder interviews, audience research and an honest audit of where you are today.' },
  { n: '02', title: 'Define', text: 'Strategy, positioning and a clear brief — the intent every later decision is measured against.' },
  { n: '03', title: 'Design', text: 'Identity, interface and content designed together, tested early and refined in the open.' },
  { n: '04', title: 'Build', text: 'Engineered by the people who designed it. Fast, accessible, and easy for your team to run.' },
  { n: '05', title: 'Grow', text: 'Launch is the beginning. We measure, learn and keep improving what we’ve built together.' },
];

export const principles = [
  { k: 'Intent over decoration', t: 'Every line, motion and pixel has to earn its place.' },
  { k: 'Designers who build', t: 'No handover gap. The same team carries an idea from sketch to production.' },
  { k: 'Rooted, not regional', t: 'Shaped by Indian craft and geometry, made for an international audience.' },
];

/* ------------------------------------------------------------------
   PRICING
------------------------------------------------------------------- */
export type PackageId = 'starter' | 'professional' | 'custom';

export const packages: {
  id: Exclude<PackageId, 'custom'>;
  n: string;
  name: string;
  price: number;
  description: string;
  includes: string[];
}[] = [
  {
    id: 'starter',
    n: '01',
    name: 'Starter',
    price: 3999,
    description: 'A professional one-page website for businesses looking to establish their online presence.',
    includes: [
      'Custom-designed one-page website',
      'Home section',
      'About section',
      'Services section',
      'Contact section',
      'Responsive mobile and desktop design',
      'WhatsApp integration',
      'Contact enquiry form',
      'Social media links',
      'Basic SEO setup',
      'One revision round',
    ],
  },
  {
    id: 'professional',
    n: '02',
    name: 'Professional',
    price: 7999,
    description: 'A complete multi-page website for businesses that need a stronger and more detailed online presence.',
    includes: [
      'Up to five pages',
      'Custom UI/UX design',
      'Responsive desktop and mobile layouts',
      'WhatsApp integration',
      'Contact enquiry form',
      'Image gallery',
      'Social media integration',
      'Basic SEO setup',
      'Basic performance optimisation',
      'Two revision rounds',
    ],
  },
];

/** At-a-glance comparison (kept short so it reads well on a phone). */
export const comparison: { label: string; starter: string; professional: string }[] = [
  { label: 'Pages', starter: '1 (one-page)', professional: 'Up to 5' },
  { label: 'Design', starter: 'Custom design', professional: 'Custom UI/UX' },
  { label: 'Mobile & desktop', starter: '✓', professional: '✓' },
  { label: 'WhatsApp & enquiry form', starter: '✓', professional: '✓' },
  { label: 'Image gallery', starter: '—', professional: '✓' },
  { label: 'Basic SEO', starter: '✓', professional: '✓' },
  { label: 'Performance optimisation', starter: '—', professional: 'Basic' },
  { label: 'Revision rounds', starter: '1', professional: '2' },
];

export const pricingNote =
  'Domain registration, hosting, premium plugins, third-party services and additional requirements are quoted separately.';
export const customNote =
  'Need advanced backend functionality, user accounts, bookings or a full e-commerce store? These are scoped and quoted individually.';

/* ------------------------------------------------------------------
   PAYMENT POLICY — 50% advance, 50% before launch
------------------------------------------------------------------- */
export const paymentStages = [
  { share: 0.5, title: 'Advance', when: 'Before development begins' },
  { share: 0.5, title: 'Final payment', when: 'After project approval, before launch' },
];

/* ------------------------------------------------------------------
   FOUNDING CLIENT OFFER
   Set `slotsRemaining` to the real number of open slots (3 → 0).
   Never set it lower than the truth to create urgency.
------------------------------------------------------------------- */
export const foundingOffer = {
  totalSlots: 3,
  slotsRemaining: 3,
  includes: ['Minor bug fixes', 'Basic functionality checks', 'Up to two small content updates', 'Assistance with minor website issues'],
  excludes: ['New pages', 'New features', 'Complete redesigns', 'Major functionality changes', 'Domain and hosting charges', 'Third-party subscriptions'],
};

/* ------------------------------------------------------------------
   ENQUIRY FORM OPTIONS
------------------------------------------------------------------- */
export const packageOptions: { id: PackageId; label: string }[] = [
  { id: 'starter', label: 'Starter — ₹3,999' },
  { id: 'professional', label: 'Professional — ₹7,999' },
  { id: 'custom', label: 'Custom project' },
];

export const businessCategories = [
  'Clinic / Healthcare',
  'Restaurant / Café',
  'Salon / Spa',
  'Gym / Fitness',
  'Retail / Shop',
  'Real estate',
  'Education / Coaching',
  'Professional services',
  'Other',
];

/* Enquiry backend: set VITE_CONTACT_ENDPOINT to receive JSON.
   Empty = awaiting configuration: the form validates but clearly says nothing was sent. */
export const contactEndpoint: string = import.meta.env.VITE_CONTACT_ENDPOINT ?? '';
