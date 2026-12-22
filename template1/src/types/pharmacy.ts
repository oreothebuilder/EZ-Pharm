export type StockStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';

export type ScheduleType =
  | 'OTC / Wellness'
  | 'Schedule H (Rx Required)'
  | 'Schedule H1 (Rx Required)';

export type MedicineCategory =
  | 'Pain & Fever'
  | 'Cardiac & Diabetes'
  | 'Antibiotics & Anti-infectives'
  | 'Gastrointestinal'
  | 'Respiratory & Allergy'
  | 'Vitamins & Supplements'
  | 'Dermatology'
  | 'Pediatric'
  | 'Ayurvedic & Wellness'
  | 'Medical Devices';

export interface MedicineRecord {
  id: string;
  medicineName: string;
  brandName: string;
  genericName: string;
  manufacturer: string;
  category: MedicineCategory;
  stockStatus: StockStatus;
  stockQuantityLabel: string;
  mrp: number;
  ptr: number | null;
  ptc: number | null;
  packSize: string;
  scheduleType: ScheduleType;
  requiresPrescription: boolean;
  storageCondition: string;
  description: string;
  updatedAt: string;
}

export interface PharmacyService {
  id: string;
  number: string;
  title: string;
  description: string;
  tags: string[];
  icon: 'shield' | 'thermometer' | 'stethoscope' | 'pill' | 'heart' | 'clock';
}

export interface PharmacyGalleryItem {
  id: string;
  number: string;
  tag: string;
  title: string;
  description: string;
  contextLabel: string;
  highlights: string[];
  imageUrl: string;
}

export interface PharmacistMember {
  id: string;
  name: string;
  role: string;
  isLead: boolean;
  registrationNumber: string;
  registrationCouncil: string;
  credentials: string;
  experienceYears: number;
  introduction: string;
  specializations: string[];
  photoUrl: string;
}

export interface LicenceDetailRow {
  label: string;
  value: string;
}

export interface RegulatoryDocumentItem {
  id: string;
  title: string;
  category: 'Drug Licence' | 'Pharmacist Registration' | 'Tax & Food Safety' | 'Premises & SOP';
  referenceNumber: string;
  issuingAuthority: string;
  validUpto: string;
  status: 'Verified & Active' | 'Pending Upload';
  description: string;
  fileUrl: string | null;
  fileName: string | null;
}

export interface LicenceInfo {
  drugLicenceForm20: string;
  drugLicenceForm21: string;
  fssaiNumber: string;
  gstin: string;
  licenceHolderName: string;
  issuingAuthority: string;
  validFrom: string;
  validUpto: string;
  licensedPremisesAddress: string;
  registeredPharmacistName: string;
  registeredPharmacistRegNo: string;
  additionalDetails: LicenceDetailRow[];
  documents: RegulatoryDocumentItem[];
  documentUrl: string | null;
  documentName: string | null;
}

export interface PatientReview {
  id: string;
  author: string;
  subtitle: string;
  rating: number;
  quote: string;
  tags: string[];
}

export interface PharmacyFAQ {
  id: string;
  question: string;
  answer: string;
}

export interface PharmacyInfo {
  name: string;
  shortName: string;
  tagline: string;
  establishedYear: number;
  shortDescription: string;
  phone: string;
  phoneHref: string;
  whatsappNumber: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  pincode: string;
  landmark: string;
  directions: string;
  googleMapsEmbedUrl: string;
  googleMapsDirectionsUrl: string;
  weekdayHours: string;
  sundayHours: string;
  emergencyHoursNote: string;
  heroImageUrl: string;
  aboutIntro: string;
  aboutHistory: string;
  missionStatement: string;
  commitmentStatement: string;
  stats: {
    yearsExperience: string;
    formulationsCount: string;
    patientsServed: string;
    authenticityRate: string;
  };
  services: PharmacyService[];
  gallery: PharmacyGalleryItem[];
  reviews: PatientReview[];
  faqs: PharmacyFAQ[];
}

export interface EnquiryRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'New' | 'Resolved';
}

export interface PharmacyDatabase {
  pharmacy: PharmacyInfo;
  pharmacists: PharmacistMember[];
  licence: LicenceInfo;
  medicines: MedicineRecord[];
  enquiries: EnquiryRecord[];
}
