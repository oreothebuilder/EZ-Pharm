import { SEED_DATABASE } from '../data/seedData';
import {
  CustomerEnquiry,
  LicenceInfo,
  MedicineRecord,
  PharmacistMember,
  PharmacyDatabase,
  PharmacyInfo,
  WeeklyAuditLogItem,
} from '../types/pharmacy';

const STORAGE_KEY = 'gomti_medcare_template2_db_v2';

export function loadDatabase(): PharmacyDatabase {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_DATABASE));
      return SEED_DATABASE;
    }
    const parsed = JSON.parse(raw) as Partial<PharmacyDatabase>;
    if (!parsed || !parsed.pharmacy || !Array.isArray(parsed.medicines)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_DATABASE));
      return SEED_DATABASE;
    }
    return {
      pharmacy: { ...SEED_DATABASE.pharmacy, ...parsed.pharmacy },
      medicines: parsed.medicines,
      pharmacists:
        Array.isArray(parsed.pharmacists) && parsed.pharmacists.length > 0
          ? parsed.pharmacists
          : SEED_DATABASE.pharmacists,
      licence: {
        ...SEED_DATABASE.licence,
        ...parsed.licence,
        documents:
          parsed.licence && Array.isArray(parsed.licence.documents)
            ? parsed.licence.documents
            : SEED_DATABASE.licence.documents,
      },
      weeklyAudits:
        Array.isArray(parsed.weeklyAudits) && parsed.weeklyAudits.length > 0
          ? parsed.weeklyAudits
          : SEED_DATABASE.weeklyAudits,
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
    };
  } catch {
    return SEED_DATABASE;
  }
}

export function saveDatabase(db: PharmacyDatabase): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    // Ignore storage quota errors in private browsing modes
  }
}

export function resetDatabase(): PharmacyDatabase {
  saveDatabase(SEED_DATABASE);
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
  member: PharmacistMember
): PharmacyDatabase {
  const exists = db.pharmacists.some((p) => p.id === member.id);
  const nextList = exists
    ? db.pharmacists.map((p) => (p.id === member.id ? member : p))
    : [...db.pharmacists, member];

  const normalized = member.isLead
    ? nextList.map((p) => ({ ...p, isLead: p.id === member.id }))
    : nextList;

  const next: PharmacyDatabase = { ...db, pharmacists: normalized };
  saveDatabase(next);
  return next;
}

export function deletePharmacistInDb(
  db: PharmacyDatabase,
  id: string
): PharmacyDatabase {
  if (db.pharmacists.length <= 1) return db;
  const filtered = db.pharmacists.filter((p) => p.id !== id);
  if (!filtered.some((p) => p.isLead)) {
    filtered[0] = { ...filtered[0], isLead: true };
  }
  const next: PharmacyDatabase = { ...db, pharmacists: filtered };
  saveDatabase(next);
  return next;
}

export function upsertMedicineInDb(
  db: PharmacyDatabase,
  medicine: MedicineRecord
): PharmacyDatabase {
  const exists = db.medicines.some((m) => m.id === medicine.id);
  const nextList = exists
    ? db.medicines.map((m) => (m.id === medicine.id ? medicine : m))
    : [medicine, ...db.medicines];
  const next: PharmacyDatabase = { ...db, medicines: nextList };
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

export function logWeeklyAuditInDb(
  db: PharmacyDatabase,
  audit: Omit<WeeklyAuditLogItem, 'id'>
): PharmacyDatabase {
  const entry: WeeklyAuditLogItem = {
    ...audit,
    id: `aud-${Date.now()}`,
  };
  const next: PharmacyDatabase = {
    ...db,
    pharmacy: {
      ...db.pharmacy,
      lastWeeklyUpdateDate: audit.auditDate,
    },
    weeklyAudits: [entry, ...db.weeklyAudits],
  };
  saveDatabase(next);
  return next;
}

export function addEnquiryInDb(
  db: PharmacyDatabase,
  enquiry: Omit<CustomerEnquiry, 'id' | 'createdAt' | 'status'>
): PharmacyDatabase {
  const item: CustomerEnquiry = {
    ...enquiry,
    id: `enq-${Date.now()}`,
    createdAt: new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }),
    status: 'New',
  };
  const next: PharmacyDatabase = {
    ...db,
    enquiries: [item, ...db.enquiries],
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
        ? { ...e, status: e.status === 'New' ? 'Reviewed' : 'New' }
        : e
    ),
  };
  saveDatabase(next);
  return next;
}
