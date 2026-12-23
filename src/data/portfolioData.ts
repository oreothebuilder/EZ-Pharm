export interface WebsiteShowcaseItem {
  id: string;
  number: string;
  name: string;
  brandExample: string;
  city: string;
  category: string;
  description: string;
  palette: string[];
  accentBg: string;
  highlights: string[];
  demoUrl: string;
  previewImage: string;
  bestFor: string;
}

export const PORTFOLIO_WEBSITES: WebsiteShowcaseItem[] = [
  {
    id: 'arogya-care',
    number: 'Example 01',
    name: 'Classic Editorial Retail',
    brandExample: 'Arogya Care Pharmacy',
    city: 'Bengaluru (Adaptable for UP)',
    category: 'Community Retail Pharmacy',
    description:
      'Clean navy-and-teal healthcare editorial layout with rounded cards, live medicine availability directory, pharmacist spotlight, regulatory vault, and owner admin panel.',
    palette: ['#0A2540', '#0D9488', '#F5F9FC'],
    accentBg: 'from-[#0A2540] to-[#0D9488]',
    highlights: [
      'Searchable Medicine Directory (MRP, PTR, PTC)',
      'Drug Licence & Regulatory Vault',
      'Registered Pharmacist Showcase',
      'Owner Admin Dashboard',
    ],
    demoUrl: './demos/template1/index.html',
    previewImage: './demos/template1/images/hero-pharmacy.jpg',
    bestFor: 'Neighborhood retail medical stores & wellness chemists',
  },
  {
    id: 'gomti-medcare',
    number: 'Example 02',
    name: 'Clinical Emerald & Hospital Grid',
    brandExample: 'Gomti MedCare & Hospital Pharmacy',
    city: 'Lucknow, Uttar Pradesh',
    category: 'Hospital-Attached & In-Patient',
    description:
      'Forest-slate and emerald Swiss grid built specifically for UPFSDA hospital & retail compliance—featuring PTR/PTC/MRP comparison cards, weekly audit register, and printable counter QR placard.',
    palette: ['#0F2922', '#059669', '#FAFBF9'],
    accentBg: 'from-[#0F2922] to-[#059669]',
    highlights: [
      'UPFSDA PTR / PTC / MRP Comparison Spotlight',
      'Printable Counter QR Placard Generator',
      'Weekly Stock Reconciliation Audit Log',
      'In-Patient & Cold-Chain Formulary',
    ],
    demoUrl: './demos/template2/index.html',
    previewImage: './demos/template2/images/hero-clinical-pharmacy.jpg',
    bestFor: 'Hospital-attached pharmacies & clinics serving in-patients',
  },
  {
    id: 'kashi-vitalis',
    number: 'Example 03',
    name: '3D Interactive & Motion Edition',
    brandExample: 'Kashi Vitalis Pharmacy',
    city: 'Varanasi, Uttar Pradesh',
    category: 'Flagship Modern Dispensary',
    description:
      'Midnight-indigo premium showcase featuring mouse-tracked 3D perspective tilt cards, an interactive 3D flippable Drug Licence / Counter QR card, and animated PTR/PTC depth visualizers.',
    palette: ['#0B1120', '#4F46E5', '#0EA5E9'],
    accentBg: 'from-[#0B1120] via-indigo-900 to-cyan-700',
    highlights: [
      '3D Tilt Cards with Specular Glare',
      '3D Flippable Digital Licence <-> Counter QR Card',
      'Animated PTR / PTC / MRP Bar Visualizer',
      'Spring-Animated Navigation & Modals',
    ],
    demoUrl: './demos/template3/index.html',
    previewImage: './demos/template3/images/hero-kashi-pharmacy.jpg',
    bestFor: 'Modern flagship pharmacies wanting a high-impact interactive brand',
  },
  {
    id: 'prayag-sangam',
    number: 'Example 04',
    name: 'Heritage Apothecary & A–Z Ledger',
    brandExample: 'Prayag Sangam Medical Store',
    city: 'Prayagraj, Uttar Pradesh',
    category: 'Established Family Medical Store',
    description:
      'Warm ivory paper and Fraunces editorial serif design built for trusted multi-decade family chemists—featuring a live hero PTR/PTC lookup widget and A–Z alphabetical medicine index.',
    palette: ['#182426', '#0F766E', '#FAF8F4'],
    accentBg: 'from-[#182426] to-[#0F766E]',
    highlights: [
      'Hero Live Stock & PTR/PTC Lookup Widget',
      'A–Z Alphabetical Index Bar in Ledger',
      'UPFSDA 5-Point Disclosure Checklist',
      'Printable Counter QR & Heritage Timeline',
    ],
    demoUrl: './demos/template4/index.html',
    previewImage: './demos/template4/images/hero-pharmacy.jpg',
    bestFor: 'Established multi-decade family pharmacies & regional chemists',
  },
  {
    id: 'yamuna-24x7',
    number: 'Example 05',
    name: '24×7 Trauma & Critical Care Bento',
    brandExample: 'Yamuna 24×7 Critical Care Pharmacy',
    city: 'Noida, Uttar Pradesh',
    category: '24×7 ICU & Emergency Pharmacy',
    description:
      'High-contrast clinical cobalt Bento-grid interface designed for 24×7 trauma and critical care pharmacies—featuring live ICU formulary status, day/night pharmacist roster, and mini counter QR.',
    palette: ['#0F172A', '#2563EB', '#F4F7FB'],
    accentBg: 'from-[#0F172A] to-[#2563EB]',
    highlights: [
      'Modular Clinical Bento Hero Layout',
      '24×7 Day & Night Pharmacist Roster',
      'ICU Injectables & Biologics Explorer',
      'Live Stock Health Counters & QR Placard',
    ],
    demoUrl: './demos/template5/index.html',
    previewImage: './demos/template5/images/pharmacy-vials.jpg',
    bestFor: '24×7 emergency pharmacies, trauma centers & critical-care hubs',
  },
];

export const NOTIFICATION_KEY_TAKEAWAYS = [
  { particular: 'Regulatory authority', details: 'Uttar Pradesh Food Safety and Drug Administration (UPFSDA)' },
  { particular: 'Notification reference reported', details: 'FSDA/OC/2026-27/3208 (Issued by Commissioner Roshan Jacob)' },
  { particular: 'Announced implementation date', details: '1 November 2026' },
  { particular: 'Applicable businesses', details: 'Retail pharmacies across Uttar Pradesh, including hospital pharmacies' },
  { particular: 'Website requirement', details: 'Publicly accessible pharmacy website (plus counter URL / QR code / app)' },
  { particular: 'Stock update frequency', details: 'Weekly reconciliation & public update' },
  { particular: 'Additional pricing disclosure', details: 'PTR and PTC details for hospital pharmacies and those serving in-patients' },
  { particular: 'Primary objective', details: 'Improve pharmacy and medicine pricing transparency' },
];

export const INSPECTION_FINDINGS = [
  { metric: '214', label: 'Hospital pharmacies inspected across UP' },
  { metric: '130', label: 'Medicines examined for price differences' },
  { metric: '36', label: 'Medicines carried MRPs over 10× procurement cost' },
  { metric: '~67×', label: 'Polymyxin-B case: ₹74.09 purchase price vs ₹4,980.94 MRP' },
];

export const MANDATORY_DISCLOSURES = [
  {
    number: '01',
    title: 'Drug Licence Information',
    summary:
      'Every retail pharmacy must publish its valid drug licence details on its website—including the relevant Form 20 / 21 licence numbers and licence-holder information matching actual records.',
  },
  {
    number: '02',
    title: 'Registered Pharmacist Details',
    summary:
      'Display full details of the appointed registered pharmacist: full name, State Pharmacy Council registration number, and a clear photograph so customers can verify the qualified professional.',
  },
  {
    number: '03',
    title: 'Licensed Premises Address',
    summary:
      'Publish the exact address of the licensed pharmacy premises so patients can verify the operating location and match it against regulatory records.',
  },
  {
    number: '04',
    title: 'Weekly Medicine Stock Information',
    summary:
      'Publish available medicine stock information and update it weekly by reconciling purchases, sales, returns, batch numbers, and available quantities.',
  },
  {
    number: '05',
    title: 'Public Website & QR Code Access',
    summary:
      'The website must be publicly accessible without login barriers, prominently displayed at the pharmacy counter, and reachable via a scannable counter QR code or app.',
  },
];

export const PRICING_TERMS = [
  {
    term: 'PTR',
    fullForm: 'Price to Retail',
    meaning: 'Price at which the pharmacy purchases a medicine from its supplier or manufacturer.',
    example: '₹200',
  },
  {
    term: 'PTC',
    fullForm: 'Price to Consumer',
    meaning: 'Price at which the medicine is actually sold to the patient at the pharmacy counter.',
    example: '₹250',
  },
  {
    term: 'MRP',
    fullForm: 'Maximum Retail Price',
    meaning: 'Maximum retail price printed on the medicine packaging under NPPA / DPCO 2013.',
    example: 'Statutory Cap',
  },
];

export const COMPLIANCE_CHECKLIST = [
  { id: 'chk-1', item: 'Drug licence', verify: 'Keep the current Form 20 / Form 21 licence details readily available.' },
  { id: 'chk-2', item: 'Pharmacist information', verify: 'Verify the appointed pharmacist’s name, registration number, and photograph.' },
  { id: 'chk-3', item: 'Premises details', verify: 'Ensure the published address matches the licensed premises exactly.' },
  { id: 'chk-4', item: 'Medicine inventory', verify: 'Maintain accurate medicine names, generic salts, and stock quantities.' },
  { id: 'chk-5', item: 'Batch details', verify: 'Record batch numbers and expiry dates for every stocked medicine.' },
  { id: 'chk-6', item: 'Purchase records', verify: 'Maintain supplier invoices and procurement information.' },
  { id: 'chk-7', item: 'Pricing records', verify: 'Keep PTR, PTC, and MRP information accurate wherever applicable.' },
  { id: 'chk-8', item: 'Public website', verify: 'Verify that the pharmacy website is publicly accessible to all visitors.' },
  { id: 'chk-9', item: 'Counter QR code', verify: 'Check that scanning the counter QR code opens the correct live website.' },
  { id: 'chk-10', item: 'Weekly updates & log', verify: 'Establish a fixed weekly audit schedule and record each weekly update date.' },
];

export const BILLING_SOFTWARE_POINTS = [
  'Batch-wise inventory management with batch numbers',
  'Expiry date tracking and near-expiry alerts',
  'Purchase & sales transaction reconciliation',
  'Fast barcode billing at the counter',
  'Printing the drug licence number on customer invoices',
  'Maintaining Schedule H and H1 digital records',
];
