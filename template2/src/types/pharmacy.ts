export type StockStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';

export type MedicineCategory =
  | 'Cardiac & BP'
  | 'Diabetes & Endocrine'
  | 'Anti-Infectives & Critical Care'
  | 'Respiratory & Allergy'
  | 'Gastro & Hepatic'
  | 'Pain & Ortho'
  | 'Vitamins & Supplements'
  | 'Cold-Chain Biologics';

export type ScheduleType = 'OTC' | 'Schedule H' | 'Schedule H1' | 'Non-Scheduled';

export interface MedicineRecord {
  id: string;
  name: string;
  brandName: string;
  genericName: string;
  manufacturer: string;
  category: MedicineCategory;
  dosageForm: string;
  packSize: string;
  batchNumber: string;
  expiryDate: string;
  schedule: ScheduleType;
  stockStatus: StockStatus;
  availableUnits: number;
  mrp: number;
  ptr: number;
  ptc: number;
  coldChain: boolean;
  storageNote: string;
  lastUpdated: string;
}

export interface PharmacistMember {
  id: string;
  fullName: string;
  roleTitle: string;
  registrationNumber: string;
  stateCouncil: string;
  qualifications: string;
  experienceYears: number;
  shiftTiming: string;
  photoUrl: string;
  bio: string;
  specialties: string[];
  isLead: boolean;
}

export interface RegulatoryDocumentItem {
  id: string;
  title: string;
  category:
    | 'Drug Licence'
    | 'Pharmacist Registration'
    | 'Tax & Food Safety'
    | 'Premises & SOP';
  referenceNumber: string;
  issuingAuthority: string;
  validUpto: string;
  description: string;
  fileUrl?: string;
  fileName?: string;
  uploadedAt: string;
}

export interface LicenceInfo {
  drugLicenceForm20: string;
  drugLicenceForm21: string;
  hospitalDispensingPermit: string;
  licenceHolderName: string;
  issuingAuthority: string;
  circularReference: string;
  implementationDate: string;
  validFrom: string;
  validUpto: string;
  gstNumber: string;
  fssaiNumber: string;
  registeredPharmacistName: string;
  registeredPharmacistRegNo: string;
  licensedPremisesAddress: string;
  documents: RegulatoryDocumentItem[];
}

export interface WeeklyAuditLogItem {
  id: string;
  auditDate: string;
  verifiedBy: string;
  regNo: string;
  totalSkusChecked: number;
  discrepanciesResolved: string;
  notes: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  tags: string[];
}

export interface FacilityPhoto {
  id: string;
  tag: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface PharmacyInfo {
  name: string;
  shortName: string;
  tagline: string;
  pharmacyType: string;
  establishedYear: number;
  shortDescription: string;
  phone: string;
  phoneHref: string;
  whatsappNumber: string;
  email: string;
  publicPortalUrl: string;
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
  lastWeeklyUpdateDate: string;
  stats: {
    yearsExperience: string;
    formulationsCount: string;
    patientsServed: string;
    authenticityRate: string;
  };
  services: ServiceItem[];
  gallery: FacilityPhoto[];
}

export interface CustomerEnquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'New' | 'Reviewed';
}

export interface PharmacyDatabase {
  pharmacy: PharmacyInfo;
  medicines: MedicineRecord[];
  pharmacists: PharmacistMember[];
  licence: LicenceInfo;
  weeklyAudits: WeeklyAuditLogItem[];
  enquiries: CustomerEnquiry[];
}
