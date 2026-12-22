import React, { useState } from 'react';
import {
  Building2,
  CalendarCheck2,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Lock,
  LogOut,
  Mail,
  Pill,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
  UserCheck,
} from 'lucide-react';
import {
  LicenceInfo,
  MedicineCategory,
  MedicineRecord,
  PharmacistMember,
  PharmacyDatabase,
  PharmacyInfo,
  RegulatoryDocumentItem,
  ScheduleType,
  StockStatus,
  WeeklyAuditLogItem,
} from '../types/pharmacy';

interface AdminDashboardProps {
  db: PharmacyDatabase;
  initialTab?: 'medicines' | 'licence';
  onUpdatePharmacy: (updates: Partial<PharmacyInfo>) => void;
  onUpdateLicence: (updates: Partial<LicenceInfo>) => void;
  onUpsertPharmacist: (member: PharmacistMember) => void;
  onDeletePharmacist: (id: string) => void;
  onUpsertMedicine: (med: MedicineRecord) => void;
  onDeleteMedicine: (id: string) => void;
  onLogWeeklyAudit: (audit: Omit<WeeklyAuditLogItem, 'id'>) => void;
  onToggleEnquiryStatus: (id: string) => void;
  onResetDatabase: () => void;
  onExitAdmin: () => void;
}

type AdminTab = 'medicines' | 'pharmacists' | 'licence' | 'profile' | 'enquiries';

const CATEGORIES: MedicineCategory[] = [
  'Anti-Infectives & Critical Care',
  'Cardiac & BP',
  'Diabetes & Endocrine',
  'Cold-Chain Biologics',
  'Respiratory & Allergy',
  'Gastro & Hepatic',
  'Pain & Ortho',
  'Vitamins & Supplements',
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  db,
  initialTab = 'medicines',
  onUpdatePharmacy,
  onUpdateLicence,
  onUpsertPharmacist,
  onDeletePharmacist,
  onUpsertMedicine,
  onDeleteMedicine,
  onLogWeeklyAudit,
  onToggleEnquiryStatus,
  onResetDatabase,
  onExitAdmin,
}) => {
  const [authenticated, setAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab);
  const [savedToast, setSavedToast] = useState('');

  // Medicine editor state
  const [editingMed, setEditingMed] = useState<MedicineRecord | null>(null);
  const [auditNote, setAuditNote] = useState(
    'Reconciled physical shelves, batch numbers, and PTR/PTC pricing against distributor invoices.'
  );

  // Pharmacist editor state
  const [editingPharmacist, setEditingPharmacist] = useState<PharmacistMember | null>(null);

  // Pharmacy profile form state
  const [profileForm, setProfileForm] = useState<PharmacyInfo>(db.pharmacy);

  // Licence form state
  const [licenceForm, setLicenceForm] = useState<LicenceInfo>(db.licence);
  const [newDocTitle, setNewDocTitle] = useState('');
  const [newDocCategory, setNewDocCategory] =
    useState<RegulatoryDocumentItem['category']>('Drug Licence');
  const [newDocRef, setNewDocRef] = useState('');
  const [newDocValid, setNewDocValid] = useState('31 Mar 2029');
  const [newDocFileUrl, setNewDocFileUrl] = useState('');
  const [newDocFileName, setNewDocFileName] = useState('');

  const flashToast = (msg: string) => {
    setSavedToast(msg);
    setTimeout(() => setSavedToast(''), 2600);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === '2026') {
      setAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Invalid demo passcode. Use 2026 to unlock.');
    }
  };

  const startNewMedicine = () => {
    setEditingMed({
      id: `med-${Date.now()}`,
      name: '',
      brandName: '',
      genericName: '',
      manufacturer: '',
      category: 'Cardiac & BP',
      dosageForm: 'Tablet',
      packSize: 'Strip of 10 Tablets',
      batchNumber: 'UP26A01',
      expiryDate: 'Dec 2028',
      schedule: 'Schedule H',
      stockStatus: 'In Stock',
      availableUnits: 25,
      mrp: 150,
      ptr: 105,
      ptc: 135,
      coldChain: false,
      storageNote: 'Store below 25°C in dry cabinet.',
      lastUpdated: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    });
  };

  const startNewPharmacist = () => {
    setEditingPharmacist({
      id: `ph-${Date.now()}`,
      fullName: '',
      roleTitle: 'Registered Pharmacist',
      registrationNumber: 'UPPC/2026/',
      stateCouncil: 'Uttar Pradesh Pharmacy Council (Lucknow)',
      qualifications: 'B.Pharm',
      experienceYears: 4,
      shiftTiming: 'Mon – Sat • 9:00 AM – 6:00 PM',
      photoUrl: './images/pharmacist-associate.jpg',
      bio: '',
      specialties: ['Prescription Review', 'Patient Counselling'],
      isLead: false,
    });
  };

  const handleFileUploadAsDataUrl = (
    file: File | undefined,
    onLoad: (dataUrl: string, name: string) => void
  ) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onLoad(reader.result, file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  if (!authenticated) {
    return (
      <div className="min-h-[82vh] bg-[#F1F6F4] flex items-center justify-center p-4">
        <div className="max-w-md w-full rounded-3xl bg-white border border-emerald-950/15 p-8 shadow-xl space-y-6">
          <div className="w-12 h-12 rounded-2xl bg-[#0F2922] text-emerald-300 flex items-center justify-center">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-[#0F2922]">
              Pharmacy Owner Admin Console
            </h1>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Manage medicine stock, PTR/PTC pricing, weekly UPFSDA audits, pharmacist photos,
              and licence documents.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#0F2922] mb-1.5">
                Owner Passcode (Demo PIN: <span className="font-mono-tabular">2026</span>)
              </label>
              <input
                type="password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter 2026"
                className="w-full px-4 py-2.5 rounded-xl bg-[#F1F6F4] border border-emerald-950/15 text-sm font-mono-tabular focus:bg-white focus:border-emerald-600 focus:outline-none"
              />
              {authError && <p className="text-xs text-rose-600 mt-1.5">{authError}</p>}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="submit"
                className="flex-1 py-2.5 px-4 rounded-full bg-[#0F2922] hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
              >
                Unlock Dashboard
              </button>
              <button
                type="button"
                onClick={() => setAuthenticated(true)}
                className="py-2.5 px-4 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold cursor-pointer"
              >
                Quick Demo Login
              </button>
            </div>
          </form>

          <button
            type="button"
            onClick={onExitAdmin}
            className="text-xs text-slate-500 hover:text-[#0F2922] underline cursor-pointer"
          >
            ← Return to Public Portal
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[85vh] bg-[#F1F6F4] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Bar */}
        <div className="rounded-3xl bg-[#0F2922] text-white p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
              UPFSDA Compliance &amp; Inventory Manager
            </div>
            <h1 className="font-display text-xl sm:text-2xl font-bold mt-0.5">
              {db.pharmacy.name} — Owner Dashboard
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {savedToast && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500 text-white text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {savedToast}
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                onResetDatabase();
                flashToast('Reset to default UPFSDA seed data');
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Seed
            </button>
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Public Site
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['medicines', 'Medicines & Weekly Audit', Pill],
              ['pharmacists', 'Pharmacists & Photos', UserCheck],
              ['licence', 'Licences & Documents', FileCheck2],
              ['profile', 'Pharmacy Info & QR URL', Building2],
              ['enquiries', `Enquiries (${db.enquiries.length})`, Mail],
            ] as Array<[AdminTab, string, React.ElementType]>
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                activeTab === id
                  ? 'bg-[#0F2922] text-white'
                  : 'bg-white text-[#0F2922] border border-emerald-950/10 hover:bg-emerald-50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>

        {/* TAB 1: MEDICINES & WEEKLY AUDIT */}
        {activeTab === 'medicines' && (
          <div className="space-y-6">
            {/* Stamp Weekly Audit Box */}
            <div className="rounded-3xl bg-white border border-emerald-950/10 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1 flex-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                  <CalendarCheck2 className="w-4 h-4" />
                  Weekly UPFSDA Stock Update Stamp (Last: {db.pharmacy.lastWeeklyUpdateDate})
                </div>
                <input
                  type="text"
                  value={auditNote}
                  onChange={(e) => setAuditNote(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10 text-xs"
                  placeholder="Enter weekly reconciliation notes..."
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  const today = new Date().toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  });
                  const lead = db.pharmacists.find((p) => p.isLead) ?? db.pharmacists[0];
                  onLogWeeklyAudit({
                    auditDate: today,
                    verifiedBy: lead?.fullName ?? db.licence.registeredPharmacistName,
                    regNo: lead?.registrationNumber ?? db.licence.registeredPharmacistRegNo,
                    totalSkusChecked: db.medicines.length,
                    discrepanciesResolved: 'All SKUs verified via Admin Console',
                    notes: auditNote,
                  });
                  flashToast(`Weekly audit stamped for ${today}`);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer shrink-0"
              >
                <ClipboardCheck className="w-4 h-4" />
                Stamp Weekly Audit Today
              </button>
            </div>

            {/* Add/Edit Medicine Form */}
            {editingMed ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onUpsertMedicine(editingMed);
                  setEditingMed(null);
                  flashToast('Medicine record saved');
                }}
                className="rounded-3xl bg-white border border-emerald-950/15 p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-display font-bold text-lg text-[#0F2922]">
                    Add / Edit Medicine Record
                  </h2>
                  <button
                    type="button"
                    onClick={() => setEditingMed(null)}
                    className="text-xs text-slate-500 hover:text-[#0F2922] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                  <input
                    required
                    placeholder="Medicine Name *"
                    value={editingMed.name}
                    onChange={(e) => setEditingMed({ ...editingMed, name: e.target.value })}
                    className="px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10"
                  />
                  <input
                    required
                    placeholder="Brand Name *"
                    value={editingMed.brandName}
                    onChange={(e) => setEditingMed({ ...editingMed, brandName: e.target.value })}
                    className="px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10"
                  />
                  <input
                    required
                    placeholder="Generic Composition *"
                    value={editingMed.genericName}
                    onChange={(e) => setEditingMed({ ...editingMed, genericName: e.target.value })}
                    className="px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10"
                  />
                  <input
                    required
                    placeholder="Manufacturer *"
                    value={editingMed.manufacturer}
                    onChange={(e) => setEditingMed({ ...editingMed, manufacturer: e.target.value })}
                    className="px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10"
                  />

                  <select
                    value={editingMed.category}
                    onChange={(e) =>
                      setEditingMed({
                        ...editingMed,
                        category: e.target.value as MedicineCategory,
                      })
                    }
                    className="px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>

                  <select
                    value={editingMed.schedule}
                    onChange={(e) =>
                      setEditingMed({
                        ...editingMed,
                        schedule: e.target.value as ScheduleType,
                      })
                    }
                    className="px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10"
                  >
                    <option value="OTC">OTC</option>
                    <option value="Schedule H">Schedule H</option>
                    <option value="Schedule H1">Schedule H1</option>
                    <option value="Non-Scheduled">Non-Scheduled</option>
                  </select>

                  <input
                    placeholder="Batch Number"
                    value={editingMed.batchNumber}
                    onChange={(e) => setEditingMed({ ...editingMed, batchNumber: e.target.value })}
                    className="px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10 font-mono-tabular"
                  />
                  <input
                    placeholder="Expiry (e.g. Aug 2028)"
                    value={editingMed.expiryDate}
                    onChange={(e) => setEditingMed({ ...editingMed, expiryDate: e.target.value })}
                    className="px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10"
                  />

                  <select
                    value={editingMed.stockStatus}
                    onChange={(e) =>
                      setEditingMed({
                        ...editingMed,
                        stockStatus: e.target.value as StockStatus,
                      })
                    }
                    className="px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10"
                  >
                    <option value="In Stock">In Stock</option>
                    <option value="Low Stock">Low Stock</option>
                    <option value="Out of Stock">Out of Stock</option>
                  </select>

                  <input
                    type="number"
                    placeholder="Available Packs"
                    value={editingMed.availableUnits}
                    onChange={(e) =>
                      setEditingMed({
                        ...editingMed,
                        availableUnits: Number(e.target.value) || 0,
                      })
                    }
                    className="px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10 font-mono-tabular"
                  />
                  <input
                    type="number"
                    step="0.01"
                    placeholder="PTR (₹)"
                    value={editingMed.ptr}
                    onChange={(e) =>
                      setEditingMed({ ...editingMed, ptr: Number(e.target.value) || 0 })
                    }
                    className="px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10 font-mono-tabular"
                  />
                  <input
                    type="number"
                    step="0.01"
                    placeholder="PTC (₹)"
                    value={editingMed.ptc}
                    onChange={(e) =>
                      setEditingMed({ ...editingMed, ptc: Number(e.target.value) || 0 })
                    }
                    className="px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10 font-mono-tabular"
                  />
                  <input
                    type="number"
                    step="0.01"
                    placeholder="MRP (₹)"
                    value={editingMed.mrp}
                    onChange={(e) =>
                      setEditingMed({ ...editingMed, mrp: Number(e.target.value) || 0 })
                    }
                    className="px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10 font-mono-tabular"
                  />
                  <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#F1F6F4]">
                    <input
                      type="checkbox"
                      checked={editingMed.coldChain}
                      onChange={(e) =>
                        setEditingMed({ ...editingMed, coldChain: e.target.checked })
                      }
                    />
                    2°C–8°C Cold-Chain
                  </label>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F2922] text-white text-xs font-bold cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  Save Medicine
                </button>
              </form>
            ) : (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={startNewMedicine}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F2922] hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add New Medicine
                </button>
              </div>
            )}

            {/* Medicine List */}
            <div className="rounded-3xl bg-white border border-emerald-950/10 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F1F6F4] border-b border-emerald-950/10 text-[#0F2922] font-bold">
                    <tr>
                      <th className="py-3 px-4">Medicine</th>
                      <th className="py-3 px-4">Batch / Exp</th>
                      <th className="py-3 px-4">Stock</th>
                      <th className="py-3 px-4 text-right">PTR / PTC / MRP</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {db.medicines.map((med) => (
                      <tr key={med.id}>
                        <td className="py-3 px-4">
                          <div className="font-bold text-[#0F2922]">{med.name}</div>
                          <div className="text-slate-500">{med.genericName}</div>
                        </td>
                        <td className="py-3 px-4 font-mono-tabular">
                          {med.batchNumber} • {med.expiryDate}
                        </td>
                        <td className="py-3 px-4">
                          {med.stockStatus} ({med.availableUnits})
                        </td>
                        <td className="py-3 px-4 text-right font-mono-tabular">
                          ₹{med.ptr} / ₹{med.ptc} / ₹{med.mrp}
                        </td>
                        <td className="py-3 px-4 text-right space-x-2">
                          <button
                            type="button"
                            onClick={() => setEditingMed(med)}
                            className="text-emerald-700 font-semibold hover:underline cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteMedicine(med.id);
                              flashToast('Medicine removed');
                            }}
                            className="text-rose-600 font-semibold hover:underline cursor-pointer"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PHARMACISTS & PHOTO UPLOAD */}
        {activeTab === 'pharmacists' && (
          <div className="space-y-6">
            {editingPharmacist ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onUpsertPharmacist(editingPharmacist);
                  setEditingPharmacist(null);
                  flashToast('Pharmacist profile updated');
                }}
                className="rounded-3xl bg-white border border-emerald-950/10 p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-display font-bold text-lg text-[#0F2922]">
                    Edit Pharmacist Details &amp; Photo
                  </h2>
                  <button
                    type="button"
                    onClick={() => setEditingPharmacist(null)}
                    className="text-xs text-slate-500 cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  <input
                    required
                    placeholder="Full Name"
                    value={editingPharmacist.fullName}
                    onChange={(e) =>
                      setEditingPharmacist({ ...editingPharmacist, fullName: e.target.value })
                    }
                    className="px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10"
                  />
                  <input
                    required
                    placeholder="UPPC Registration Number"
                    value={editingPharmacist.registrationNumber}
                    onChange={(e) =>
                      setEditingPharmacist({
                        ...editingPharmacist,
                        registrationNumber: e.target.value,
                      })
                    }
                    className="px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10 font-mono-tabular"
                  />
                  <input
                    placeholder="Role Title"
                    value={editingPharmacist.roleTitle}
                    onChange={(e) =>
                      setEditingPharmacist({ ...editingPharmacist, roleTitle: e.target.value })
                    }
                    className="px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10"
                  />
                  <input
                    placeholder="Qualifications"
                    value={editingPharmacist.qualifications}
                    onChange={(e) =>
                      setEditingPharmacist({
                        ...editingPharmacist,
                        qualifications: e.target.value,
                      })
                    }
                    className="px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10"
                  />
                  <input
                    placeholder="Duty Shift"
                    value={editingPharmacist.shiftTiming}
                    onChange={(e) =>
                      setEditingPharmacist({ ...editingPharmacist, shiftTiming: e.target.value })
                    }
                    className="px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10"
                  />
                  <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#F1F6F4] cursor-pointer">
                    <Upload className="w-4 h-4 text-emerald-700" />
                    <span>Upload New Photograph</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleFileUploadAsDataUrl(e.target.files?.[0], (dataUrl) =>
                          setEditingPharmacist({ ...editingPharmacist, photoUrl: dataUrl })
                        )
                      }
                    />
                  </label>
                </div>

                <textarea
                  rows={3}
                  placeholder="Professional bio..."
                  value={editingPharmacist.bio}
                  onChange={(e) =>
                    setEditingPharmacist({ ...editingPharmacist, bio: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10 text-xs"
                />

                <label className="inline-flex items-center gap-2 text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={editingPharmacist.isLead}
                    onChange={(e) =>
                      setEditingPharmacist({ ...editingPharmacist, isLead: e.target.checked })
                    }
                  />
                  Set as Chief / Lead Registered Pharmacist
                </label>

                <div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F2922] text-white text-xs font-bold cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    Save Pharmacist
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={startNewPharmacist}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F2922] text-white text-xs font-bold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add Pharmacist
                </button>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              {db.pharmacists.map((p) => (
                <div
                  key={p.id}
                  className="rounded-3xl bg-white border border-emerald-950/10 p-5 flex items-center gap-4"
                >
                  <img
                    src={p.photoUrl}
                    alt={p.fullName}
                    className="w-20 h-24 rounded-2xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="font-display font-bold text-base text-[#0F2922]">
                      {p.fullName} {p.isLead && <span className="text-emerald-700">(Lead)</span>}
                    </div>
                    <div className="text-xs font-mono-tabular text-slate-600">
                      {p.registrationNumber}
                    </div>
                    <div className="text-xs text-slate-500 truncate">{p.qualifications}</div>
                    <div className="pt-2 flex gap-3 text-xs">
                      <button
                        type="button"
                        onClick={() => setEditingPharmacist(p)}
                        className="text-emerald-700 font-bold cursor-pointer"
                      >
                        Edit / Photo
                      </button>
                      {db.pharmacists.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            onDeletePharmacist(p.id);
                            flashToast('Pharmacist removed');
                          }}
                          className="text-rose-600 font-bold cursor-pointer"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: LICENCES & DOCUMENTS */}
        {activeTab === 'licence' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onUpdateLicence(licenceForm);
                flashToast('Licence details updated');
              }}
              className="lg:col-span-6 rounded-3xl bg-white border border-emerald-950/10 p-6 space-y-4"
            >
              <h2 className="font-display font-bold text-lg text-[#0F2922]">
                Statutory Drug Licence Fields
              </h2>
              <div className="space-y-3 text-xs">
                <div>
                  <label className="font-semibold text-slate-600">Form 20 Number</label>
                  <input
                    value={licenceForm.drugLicenceForm20}
                    onChange={(e) =>
                      setLicenceForm({ ...licenceForm, drugLicenceForm20: e.target.value })
                    }
                    className="w-full mt-1 px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10 font-mono-tabular"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-600">Form 21 Number</label>
                  <input
                    value={licenceForm.drugLicenceForm21}
                    onChange={(e) =>
                      setLicenceForm({ ...licenceForm, drugLicenceForm21: e.target.value })
                    }
                    className="w-full mt-1 px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10 font-mono-tabular"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-600">Licence Holder Name</label>
                  <input
                    value={licenceForm.licenceHolderName}
                    onChange={(e) =>
                      setLicenceForm({ ...licenceForm, licenceHolderName: e.target.value })
                    }
                    className="w-full mt-1 px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-600">Licensed Premises Address</label>
                  <textarea
                    rows={2}
                    value={licenceForm.licensedPremisesAddress}
                    onChange={(e) =>
                      setLicenceForm({
                        ...licenceForm,
                        licensedPremisesAddress: e.target.value,
                      })
                    }
                    className="w-full mt-1 px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F2922] text-white text-xs font-bold cursor-pointer"
              >
                <Save className="w-4 h-4" />
                Save Licence Details
              </button>
            </form>

            <div className="lg:col-span-6 rounded-3xl bg-white border border-emerald-950/10 p-6 space-y-4">
              <h2 className="font-display font-bold text-lg text-[#0F2922]">
                Upload New Compliance Document
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newDocTitle.trim() || !newDocRef.trim()) return;
                  const newDoc: RegulatoryDocumentItem = {
                    id: `doc-${Date.now()}`,
                    title: newDocTitle.trim(),
                    category: newDocCategory,
                    referenceNumber: newDocRef.trim(),
                    issuingAuthority: licenceForm.issuingAuthority,
                    validUpto: newDocValid,
                    description: 'Uploaded via Gomti MedCare Owner Dashboard.',
                    fileUrl: newDocFileUrl || undefined,
                    fileName: newDocFileName || undefined,
                    uploadedAt: new Date().toLocaleDateString('en-IN', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    }),
                  };
                  const updatedDocs = [newDoc, ...db.licence.documents];
                  setLicenceForm({ ...licenceForm, documents: updatedDocs });
                  onUpdateLicence({ documents: updatedDocs });
                  setNewDocTitle('');
                  setNewDocRef('');
                  setNewDocFileUrl('');
                  setNewDocFileName('');
                  flashToast('Regulatory document added');
                }}
                className="space-y-3 text-xs"
              >
                <input
                  required
                  placeholder="Document Title (e.g. Renewed Form 20C)"
                  value={newDocTitle}
                  onChange={(e) => setNewDocTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10"
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={newDocCategory}
                    onChange={(e) =>
                      setNewDocCategory(e.target.value as RegulatoryDocumentItem['category'])
                    }
                    className="px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10"
                  >
                    <option value="Drug Licence">Drug Licence</option>
                    <option value="Pharmacist Registration">Pharmacist Registration</option>
                    <option value="Tax & Food Safety">Tax &amp; Food Safety</option>
                    <option value="Premises & SOP">Premises &amp; SOP</option>
                  </select>
                  <input
                    required
                    placeholder="Reference / Licence No."
                    value={newDocRef}
                    onChange={(e) => setNewDocRef(e.target.value)}
                    className="px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10 font-mono-tabular"
                  />
                </div>
                <input
                  placeholder="Valid Upto (e.g. 31 Mar 2030)"
                  value={newDocValid}
                  onChange={(e) => setNewDocValid(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10"
                />
                <label className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#F1F6F4] border border-dashed border-emerald-700/40 cursor-pointer">
                  <Upload className="w-4 h-4 text-emerald-700" />
                  <span>{newDocFileName || 'Attach PDF or Certificate Image (Optional)'}</span>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    className="hidden"
                    onChange={(e) =>
                      handleFileUploadAsDataUrl(e.target.files?.[0], (url, fname) => {
                        setNewDocFileUrl(url);
                        setNewDocFileName(fname);
                      })
                    }
                  />
                </label>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 text-white font-bold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Publish Document
                </button>
              </form>

              <div className="pt-3 border-t border-slate-100 space-y-2">
                {db.licence.documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between gap-2 text-xs p-2.5 rounded-xl bg-[#FAFBF9]"
                  >
                    <span className="font-semibold text-[#0F2922] truncate">{doc.title}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const filtered = db.licence.documents.filter((d) => d.id !== doc.id);
                        setLicenceForm({ ...licenceForm, documents: filtered });
                        onUpdateLicence({ documents: filtered });
                        flashToast('Document deleted');
                      }}
                      className="text-rose-600 hover:underline shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: PHARMACY PROFILE */}
        {activeTab === 'profile' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onUpdatePharmacy(profileForm);
              flashToast('Pharmacy profile updated');
            }}
            className="rounded-3xl bg-white border border-emerald-950/10 p-6 space-y-4"
          >
            <h2 className="font-display font-bold text-lg text-[#0F2922]">
              Pharmacy Profile, Timings &amp; Counter QR Portal URL
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-semibold text-slate-600">Pharmacy Full Name</label>
                <input
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-600">Public QR Portal URL</label>
                <input
                  value={profileForm.publicPortalUrl}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, publicPortalUrl: e.target.value })
                  }
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10 font-mono-tabular"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-600">Phone</label>
                <input
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-600">Email</label>
                <input
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-600">Weekday Hours</label>
                <input
                  value={profileForm.weekdayHours}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, weekdayHours: e.target.value })
                  }
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-600">Sunday Hours</label>
                <input
                  value={profileForm.sundayHours}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, sundayHours: e.target.value })
                  }
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-[#F1F6F4] border border-emerald-950/10"
                />
              </div>
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F2922] text-white text-xs font-bold cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Save Pharmacy Info
            </button>
          </form>
        )}

        {/* TAB 5: ENQUIRIES */}
        {activeTab === 'enquiries' && (
          <div className="rounded-3xl bg-white border border-emerald-950/10 p-6 space-y-4">
            <h2 className="font-display font-bold text-lg text-[#0F2922]">
              Patient &amp; Customer Enquiries
            </h2>
            {db.enquiries.length === 0 ? (
              <p className="text-sm text-slate-500">No customer enquiries recorded yet.</p>
            ) : (
              <div className="space-y-3">
                {db.enquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="p-4 rounded-2xl bg-[#FAFBF9] border border-emerald-950/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1 text-xs">
                      <div className="font-bold text-sm text-[#0F2922]">
                        {enq.name} • <span className="font-mono-tabular">{enq.phone}</span>
                      </div>
                      <div className="text-emerald-700 font-semibold">{enq.subject}</div>
                      <p className="text-slate-600">{enq.message}</p>
                      <div className="text-[11px] text-slate-400">Received: {enq.createdAt}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleEnquiryStatus(enq.id)}
                      className={`px-4 py-2 rounded-full text-xs font-bold cursor-pointer shrink-0 ${
                        enq.status === 'New'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {enq.status} (Toggle)
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
