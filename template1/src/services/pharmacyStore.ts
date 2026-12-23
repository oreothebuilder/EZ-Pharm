import { SEED_DATABASE } from '../data/seedData';
import {
  EnquiryRecord,
  LicenceInfo,
  MedicineRecord,
  PharmacistMember,
  PharmacyDatabase,
  PharmacyInfo,
} from '../types/pharmacy';

const STORAGE_KEY = 'arogya_care_pharmacy_db_v4';
const ADMIN_SESSION_KEY = 'arogya_care_admin_session_v1';

/**
 * Backend-ready repository layer.
 * Uses localStorage persistence with an async-compatible interface so it can be
 * swapped for a REST / Supabase / Firebase backend without changing UI components.
 */
export function loadDatabase(): PharmacyDatabase {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_DATABASE));
      return SEED_DATABASE;
    }
    const parsed = JSON.parse(raw) as Partial<PharmacyDatabase>;
    return {
      pharmacy: { ...SEED_DATABASE.pharmacy, ...parsed.pharmacy },
      pharmacists: parsed.pharmacists ?? SEED_DATABASE.pharmacists,
      licence: { ...SEED_DATABASE.licence, ...parsed.licence },
      medicines: parsed.medicines ?? SEED_DATABASE.medicines,
      enquiries: parsed.enquiries ?? SEED_DATABASE.enquiries,
    };
  } catch {
    return SEED_DATABASE;
  }
}

export function saveDatabase(db: PharmacyDatabase): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

export function resetDatabase(): PharmacyDatabase {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_DATABASE));
  return SEED_DATABASE;
}

export function updatePharmacyInfoInDb(
  db: PharmacyDatabase,
  updates: Partial<PharmacyInfo>
): PharmacyDatabase {
  const next: PharmacyDatabase = {
    ...db,
    pharmacy: { ...db.pharmacy, ...updates },
  };
  saveDatabase(next);
  return next;
}

export function updateLicenceInDb(
  db: PharmacyDatabase,
  updates: Partial<LicenceInfo>
): PharmacyDatabase {
  const next: PharmacyDatabase = {
    ...db,
    licence: { ...db.licence, ...updates },
  };
  saveDatabase(next);
  return next;
}

export function upsertPharmacistInDb(
  db: PharmacyDatabase,
  pharmacist: PharmacistMember
): PharmacyDatabase {
  const exists = db.pharmacists.some((p) => p.id === pharmacist.id);
  const pharmacists = exists
    ? db.pharmacists.map((p) => (p.id === pharmacist.id ? pharmacist : p))
    : [...db.pharmacists, pharmacist];
  const next: PharmacyDatabase = { ...db, pharmacists };
  saveDatabase(next);
  return next;
}

export function deletePharmacistInDb(
  db: PharmacyDatabase,
  id: string
): PharmacyDatabase {
  const next: PharmacyDatabase = {
    ...db,
    pharmacists: db.pharmacists.filter((p) => p.id !== id),
  };
  saveDatabase(next);
  return next;
}

export function upsertMedicineInDb(
  db: PharmacyDatabase,
  medicine: MedicineRecord
): PharmacyDatabase {
  const exists = db.medicines.some((m) => m.id === medicine.id);
  const medicines = exists
    ? db.medicines.map((m) => (m.id === medicine.id ? medicine : m))
    : [medicine, ...db.medicines];
  const next: PharmacyDatabase = { ...db, medicines };
  saveDatabase(next);
  return next;
}

export function deleteMedicineInDb(
  db: PharmacyDatabase,
  id: string
): PharmacyDatabase {
  const next: PharmacyDatabase = {
    ...db,
    medicines: db.medicines.filter((m) => m.id !== id),
  };
  saveDatabase(next);
  return next;
}

export function addEnquiryInDb(
  db: PharmacyDatabase,
  enquiry: Omit<EnquiryRecord, 'id' | 'createdAt' | 'status'>
): PharmacyDatabase {
  const record: EnquiryRecord = {
    ...enquiry,
    id: `enq-${Date.now()}`,
    createdAt: new Date().toISOString(),
    status: 'New',
  };
  const next: PharmacyDatabase = {
    ...db,
    enquiries: [record, ...db.enquiries],
  };
  saveDatabase(next);
  return next;
}

export function toggleEnquiryStatusInDb(
  db: PharmacyDatabase,
  id: string
): PharmacyDatabase {
  const next: PharmacyDatabase = {
    ...db,
    enquiries: db.enquiries.map((e) =>
      e.id === id
        ? { ...e, status: e.status === 'New' ? 'Resolved' : 'New' }
        : e
    ),
  };
  saveDatabase(next);
  return next;
}

export function isAdminAuthenticated(): boolean {
  return localStorage.getItem(ADMIN_SESSION_KEY) === 'authenticated';
}

export function loginAdmin(email: string, passcode: string): boolean {
  const validEmail = email.trim().toLowerCase() === 'admin@arogyacare.in';
  const validPass = passcode.trim() === 'Arogya@2026';
  if (validEmail && validPass) {
    localStorage.setItem(ADMIN_SESSION_KEY, 'authenticated');
    return true;
  }
  return false;
}

export function logoutAdmin(): void {
  localStorage.removeItem(ADMIN_SESSION_KEY);
}
