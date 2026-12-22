import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Download,
  Edit3,
  FileCheck2,
  Inbox,
  KeyRound,
  LogOut,
  Pill,
  Plus,
  RotateCcw,
  Save,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
  UserCheck,
  X,
} from 'lucide-react';
import {
  isAdminAuthenticated,
  loginAdmin,
  logoutAdmin,
} from '../services/pharmacyStore';
import {
  LicenceInfo,
  MedicineCategory,
  MedicineRecord,
  PharmacistMember,
  PharmacyDatabase,
  PharmacyInfo,
  ScheduleType,
  StockStatus,
} from '../types/pharmacy';

interface AdminDashboardProps {
  db: PharmacyDatabase;
  initialTab?: AdminTab;
  onUpdatePharmacy: (updates: Partial<PharmacyInfo>) => void;
  onUpdateLicence: (updates: Partial<LicenceInfo>) => void;
  onUpsertPharmacist: (member: PharmacistMember) => void;
  onDeletePharmacist: (id: string) => void;
  onUpsertMedicine: (med: MedicineRecord) => void;
  onDeleteMedicine: (id: string) => void;
  onToggleEnquiryStatus: (id: string) => void;
  onResetDatabase: () => void;
  onExitAdmin: () => void;
}

type AdminTab = 'medicines' | 'pharmacy' | 'pharmacists' | 'licence' | 'enquiries';

const CATEGORIES: MedicineCategory[] = [
  'Pain & Fever',
  'Cardiac & Diabetes',
  'Antibiotics & Anti-infectives',
  'Gastrointestinal',
  'Respiratory & Allergy',
  'Vitamins & Supplements',
  'Dermatology',
  'Pediatric',
  'Ayurvedic & Wellness',
  'Medical Devices',
];

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  db,
  initialTab = 'medicines',
  onUpdatePharmacy,
  onUpdateLicence,
  onUpsertPharmacist,
  onDeletePharmacist,
  onUpsertMedicine,
  onDeleteMedicine,
  onToggleEnquiryStatus,
  onResetDatabase,
  onExitAdmin,
}) => {
  const [authenticated, setAuthenticated] = useState<boolean>(() => isAdminAuthenticated());
  const [email, setEmail] = useState('');
  const [passcode, setPasscode] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab);
  const [toast, setToast] = useState<string | null>(null);

  // Medicine editor state
  const [medSearch, setMedSearch] = useState('');
  const [editingMed, setEditingMed] = useState<MedicineRecord | null>(null);

  // Pharmacy info form state
  const [pharmForm, setPharmForm] = useState<PharmacyInfo>(db.pharmacy);

  // Licence form state
  const [licForm, setLicForm] = useState<LicenceInfo>(db.licence);

  // Pharmacist editor state
  const [editingPharmacist, setEditingPharmacist] = useState<PharmacistMember | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginAdmin(email, passcode)) {
      setAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Invalid credentials. Use the demo credentials shown below.');
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    setAuthenticated(false);
  };

  const handleCreateBlankMedicine = () => {
    setEditingMed({
      id: `med-${Date.now()}`,
      medicineName: '',
      brandName: '',
      genericName: '',
      manufacturer: '',
      category: 'Pain & Fever',
      stockStatus: 'In Stock',
      stockQuantityLabel: 'Available at Counter',
      mrp: 0,
      ptr: null,
      ptc: null,
      packSize: 'Strip of 10 Tablets',
      scheduleType: 'Schedule H (Rx Required)',
      requiresPrescription: true,
      storageCondition: 'Store below 25°C',
      description: '',
      updatedAt: new Date().toISOString().slice(0, 10),
    });
  };

  const handleSaveMedicine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMed) return;
    onUpsertMedicine({
      ...editingMed,
      updatedAt: new Date().toISOString().slice(0, 10),
    });
    setEditingMed(null);
    showToast('Medicine inventory record saved.');
  };

  const handleCreateBlankPharmacist = () => {
    setEditingPharmacist({
      id: `ph-${Date.now()}`,
      name: '',
      role: 'Registered Pharmacist',
      isLead: false,
      registrationNumber: '',
      registrationCouncil: 'Karnataka State Pharmacy Council (KSPC)',
      credentials: 'B.Pharm',
      experienceYears: 3,
      introduction: '',
      specializations: ['Prescription Verification', 'Patient Counselling'],
      photoUrl: './images/pharmacist-associate.jpg',
    });
  };

  const handleSavePharmacist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPharmacist) return;
    onUpsertPharmacist(editingPharmacist);
    setEditingPharmacist(null);
    showToast('Pharmacist profile updated.');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `arogya_care_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authenticated) {
    return (
      <section className="min-h-[80vh] bg-[#F5F9FC] flex items-center justify-center p-4 py-16">
        <div className="max-w-md w-full bg-white rounded-[28px] p-8 border border-slate-200 shadow-xl">
          <div className="w-12 h-12 rounded-2xl bg-[#0A2540] text-white flex items-center justify-center mb-5">
            <KeyRound className="w-6 h-6 text-[#2DD4BF]" />
          </div>
          <h1 className="font-display text-2xl font-bold text-[#0A2540]">
            Pharmacy Owner Admin Portal
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Sign in to update medicine stock, pharmacist photos, drug licence documents, and store
            details.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@arogyacare.in"
                className="w-full px-4 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200 text-sm focus:outline-none focus:border-[#0D9488]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Passcode
              </label>
              <input
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="••••••••••"
                className="w-full px-4 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200 text-sm focus:outline-none focus:border-[#0D9488]"
              />
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#0A2540] hover:bg-[#0D9488] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Sign In to Admin Dashboard
            </button>
          </form>

          {/* Demo Access Helper for Client Evaluation */}
          <div className="mt-6 p-4 rounded-2xl bg-[#F5F9FC] border border-slate-200 text-xs space-y-2">
            <div className="font-bold text-[#0A2540] flex items-center justify-between">
              <span>Client Preview Credentials</span>
              <button
                type="button"
                onClick={() => {
                  setEmail('admin@arogyacare.in');
                  setPasscode('Arogya@2026');
                }}
                className="text-[#0D9488] font-bold hover:underline cursor-pointer"
              >
                Auto-fill
              </button>
            </div>
            <div className="text-slate-600">
              Email: <code className="font-mono-code font-semibold">admin@arogyacare.in</code>
            </div>
            <div className="text-slate-600">
              Passcode: <code className="font-mono-code font-semibold">Arogya@2026</code>
            </div>
          </div>

          <button
            type="button"
            onClick={onExitAdmin}
            className="mt-5 w-full text-center text-xs font-semibold text-slate-500 hover:text-[#0A2540] cursor-pointer"
          >
            &larr; Return to Public Pharmacy Website
          </button>
        </div>
      </section>
    );
  }

  const filteredAdminMeds = db.medicines.filter((m) => {
    const q = medSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      m.medicineName.toLowerCase().includes(q) ||
      m.brandName.toLowerCase().includes(q) ||
      m.genericName.toLowerCase().includes(q)
    );
  });

  const unreadEnquiries = db.enquiries.filter((e) => e.status === 'New').length;

  return (
    <section className="min-h-[85vh] bg-[#F5F9FC] py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="bg-[#0A2540] text-white rounded-3xl p-5 sm:p-6 mb-6 flex flex-wrap items-center justify-between gap-4 shadow-lg">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2DD4BF]">
              <ShieldCheck className="w-4 h-4" />
              Secure Pharmacy Management
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold mt-1">
              {db.pharmacy.name} — Admin Dashboard
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Export JSON
            </button>
            <button
              type="button"
              onClick={() => {
                onResetDatabase();
                setPharmForm(db.pharmacy);
                showToast('Demo data restored to defaults.');
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Demo
            </button>
            <button
              type="button"
              onClick={onExitAdmin}
              className="px-4 py-2 rounded-full bg-[#0D9488] hover:bg-[#0F766E] text-xs font-semibold cursor-pointer"
            >
              View Live Site
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 text-xs font-semibold cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>

        {/* Toast notification */}
        {toast && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-600 text-white text-sm font-semibold flex items-center gap-2 shadow-md">
            <CheckCircle2 className="w-5 h-5" />
            {toast}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { id: 'medicines', label: `Medicine Stock (${db.medicines.length})`, icon: Pill },
            { id: 'pharmacy', label: 'Pharmacy Info & Hours', icon: Building2 },
            {
              id: 'pharmacists',
              label: `Pharmacists & Photos (${db.pharmacists.length})`,
              icon: UserCheck,
            },
            { id: 'licence', label: 'Licence & Documents', icon: FileCheck2 },
            {
              id: 'enquiries',
              label: `Enquiries (${unreadEnquiries} New)`,
              icon: Inbox,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as AdminTab)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#0A2540] text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-[#0D9488]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: MEDICINES CRUD */}
        {activeTab === 'medicines' && (
          <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="relative flex-1 min-w-[240px] max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={medSearch}
                  onChange={(e) => setMedSearch(e.target.value)}
                  placeholder="Filter inventory by name, brand, or generic..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200 text-sm focus:outline-none focus:border-[#0D9488]"
                />
              </div>

              <button
                type="button"
                onClick={handleCreateBlankMedicine}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-semibold cursor-pointer shadow-sm"
              >
                <Plus className="w-4 h-4" />
                Add Medicine Record
              </button>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#F5F9FC] text-slate-600 text-xs uppercase tracking-wider border-b border-slate-200">
                    <th className="py-3 px-4">Medicine &amp; Brand</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Quick Stock Toggle</th>
                    <th className="py-3 px-4 text-right">MRP / PTR / PTC</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredAdminMeds.map((med) => (
                    <tr key={med.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4">
                        <div className="font-bold text-[#0A2540]">{med.medicineName}</div>
                        <div className="text-xs text-slate-500">
                          {med.brandName} • {med.genericName}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600">{med.category}</td>
                      <td className="py-3 px-4">
                        <select
                          value={med.stockStatus}
                          onChange={(e) => {
                            onUpsertMedicine({
                              ...med,
                              stockStatus: e.target.value as StockStatus,
                              updatedAt: new Date().toISOString().slice(0, 10),
                            });
                            showToast(`Updated stock status for ${med.medicineName}`);
                          }}
                          className={`px-2.5 py-1 rounded-full text-xs font-bold border cursor-pointer ${
                            med.stockStatus === 'In Stock'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : med.stockStatus === 'Low Stock'
                                ? 'bg-amber-50 text-amber-700 border-amber-200'
                                : 'bg-rose-50 text-rose-700 border-rose-200'
                          }`}
                        >
                          <option value="In Stock">In Stock</option>
                          <option value="Low Stock">Low Stock</option>
                          <option value="Out of Stock">Out of Stock</option>
                        </select>
                      </td>
                      <td className="py-3 px-4 text-right font-mono-code text-xs whitespace-nowrap">
                        <div className="font-bold text-[#0A2540]">MRP ₹{med.mrp.toFixed(2)}</div>
                        <div className="text-slate-500">
                          PTR {med.ptr !== null ? `₹${med.ptr}` : '—'} | PTC{' '}
                          {med.ptc !== null ? `₹${med.ptc}` : '—'}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEditingMed(med)}
                            aria-label={`Edit ${med.medicineName}`}
                            className="p-2 rounded-lg border border-slate-200 text-[#0A2540] hover:bg-[#F5F9FC] cursor-pointer"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteMedicine(med.id);
                              showToast(`Removed ${med.medicineName}`);
                            }}
                            aria-label={`Delete ${med.medicineName}`}
                            className="p-2 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: PHARMACY INFO & HOURS */}
        {activeTab === 'pharmacy' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onUpdatePharmacy(pharmForm);
              showToast('Pharmacy information & store hours updated.');
            }}
            className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[#0A2540]">
                  Pharmacy Store Information
                </h2>
                <p className="text-xs text-slate-500">
                  Changes reflect immediately across Hero, About, Contact, and Footer.
                </p>
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A2540] hover:bg-[#0D9488] text-white text-xs font-semibold cursor-pointer"
              >
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Pharmacy Name
                </label>
                <input
                  type="text"
                  value={pharmForm.name}
                  onChange={(e) => setPharmForm({ ...pharmForm, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Contact Phone
                </label>
                <input
                  type="text"
                  value={pharmForm.phone}
                  onChange={(e) => setPharmForm({ ...pharmForm, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  WhatsApp Digits (with country code, e.g. 918041237890)
                </label>
                <input
                  type="text"
                  value={pharmForm.whatsappNumber}
                  onChange={(e) => setPharmForm({ ...pharmForm, whatsappNumber: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={pharmForm.email}
                  onChange={(e) => setPharmForm({ ...pharmForm, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Weekday Hours
                </label>
                <input
                  type="text"
                  value={pharmForm.weekdayHours}
                  onChange={(e) => setPharmForm({ ...pharmForm, weekdayHours: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Sunday Hours
                </label>
                <input
                  type="text"
                  value={pharmForm.sundayHours}
                  onChange={(e) => setPharmForm({ ...pharmForm, sundayHours: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Address Line 1 &amp; 2
                </label>
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={pharmForm.addressLine1}
                    onChange={(e) => setPharmForm({ ...pharmForm, addressLine1: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200"
                  />
                  <input
                    type="text"
                    value={pharmForm.addressLine2}
                    onChange={(e) => setPharmForm({ ...pharmForm, addressLine2: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200"
                  />
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  About Introduction
                </label>
                <textarea
                  rows={2}
                  value={pharmForm.aboutIntro}
                  onChange={(e) => setPharmForm({ ...pharmForm, aboutIntro: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Upload New Hero / Storefront Photograph
                </label>
                <div className="flex flex-wrap items-center gap-4">
                  <img
                    src={pharmForm.heroImageUrl}
                    alt="Current Hero Preview"
                    className="w-28 h-16 object-cover rounded-xl border border-slate-200 bg-[#F5F9FC]"
                  />
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 bg-[#F5F9FC] hover:bg-slate-100 text-xs font-semibold cursor-pointer">
                    <Upload className="w-4 h-4 text-[#0D9488]" />
                    Choose Store Image
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const dataUrl = await readFileAsDataUrl(file);
                        setPharmForm({ ...pharmForm, heroImageUrl: dataUrl });
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>
          </form>
        )}

        {/* TAB 3: PHARMACISTS & PHOTOGRAPHS */}
        {activeTab === 'pharmacists' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[#0A2540]">
                  Registered Pharmacists &amp; Photographs
                </h2>
                <p className="text-xs text-slate-500">
                  Upload portraits and keep KSPC registration numbers and credentials up to date.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCreateBlankPharmacist}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Pharmacist
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {db.pharmacists.map((member) => (
                <div
                  key={member.id}
                  className="p-5 rounded-2xl border border-slate-200 bg-[#F5F9FC] flex gap-4 items-start"
                >
                  <img
                    src={member.photoUrl}
                    alt={member.name}
                    className="w-20 h-20 rounded-2xl object-cover border border-slate-200 bg-white shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-display font-bold text-base text-[#0A2540]">
                      {member.name}
                    </div>
                    <div className="text-xs text-[#0D9488] font-semibold">{member.role}</div>
                    <div className="font-mono-code text-xs text-slate-600 mt-1">
                      {member.registrationNumber}
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingPharmacist(member)}
                        className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#0A2540] hover:border-[#0D9488] cursor-pointer"
                      >
                        Edit / Upload Photo
                      </button>
                      {db.pharmacists.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            onDeletePharmacist(member.id);
                            showToast(`Removed ${member.name}`);
                          }}
                          className="px-3 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700 cursor-pointer"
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

        {/* TAB 4: LICENCE & REGULATORY DOCUMENTS */}
        {activeTab === 'licence' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onUpdateLicence(licForm);
              showToast('Licence & regulatory details updated.');
            }}
            className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[#0A2540]">
                  Drug Licence &amp; Regulatory Documents
                </h2>
                <p className="text-xs text-slate-500">
                  Update Form 20/21 numbers and upload scanned licence PDF or image for public
                  verification.
                </p>
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A2540] hover:bg-[#0D9488] text-white text-xs font-semibold cursor-pointer"
              >
                <Save className="w-4 h-4" />
                Save Licence Info
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Drug Licence No. (Form 20)
                </label>
                <input
                  type="text"
                  value={licForm.drugLicenceForm20}
                  onChange={(e) =>
                    setLicForm({ ...licForm, drugLicenceForm20: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200 font-mono-code"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Drug Licence No. (Form 21)
                </label>
                <input
                  type="text"
                  value={licForm.drugLicenceForm21}
                  onChange={(e) =>
                    setLicForm({ ...licForm, drugLicenceForm21: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200 font-mono-code"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Licence Holder Name
                </label>
                <input
                  type="text"
                  value={licForm.licenceHolderName}
                  onChange={(e) =>
                    setLicForm({ ...licForm, licenceHolderName: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Issuing Authority
                </label>
                <input
                  type="text"
                  value={licForm.issuingAuthority}
                  onChange={(e) =>
                    setLicForm({ ...licForm, issuingAuthority: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Valid From
                </label>
                <input
                  type="text"
                  value={licForm.validFrom}
                  onChange={(e) => setLicForm({ ...licForm, validFrom: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Valid Upto
                </label>
                <input
                  type="text"
                  value={licForm.validUpto}
                  onChange={(e) => setLicForm({ ...licForm, validUpto: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Licensed Premises Address
                </label>
                <input
                  type="text"
                  value={licForm.licensedPremisesAddress}
                  onChange={(e) =>
                    setLicForm({ ...licForm, licensedPremisesAddress: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200"
                />
              </div>

              <div className="sm:col-span-2 p-4 rounded-2xl bg-[#F5F9FC] border border-slate-200 space-y-3">
                <div className="text-xs font-bold text-[#0A2540]">
                  Manage Submitted Regulatory Documents (Publicly shown on Licences &amp; Docs page)
                </div>
                <div className="space-y-2.5">
                  {licForm.documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="p-3 rounded-xl bg-white border border-slate-200 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div>
                        <div className="text-xs font-bold text-[#0A2540]">{doc.title}</div>
                        <div className="text-[11px] text-slate-500 font-mono-code">
                          {doc.referenceNumber} •{' '}
                          {doc.fileUrl ? `Uploaded: ${doc.fileName}` : doc.status}
                        </div>
                      </div>
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F5F9FC] border border-slate-300 text-[11px] font-semibold cursor-pointer hover:border-[#0D9488]">
                        <Upload className="w-3.5 h-3.5 text-[#0D9488]" />
                        {doc.fileUrl ? 'Replace File' : 'Upload PDF / Scan'}
                        <input
                          type="file"
                          accept=".pdf,image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const dataUrl = await readFileAsDataUrl(file);
                            setLicForm({
                              ...licForm,
                              documents: licForm.documents.map((d) =>
                                d.id === doc.id
                                  ? {
                                      ...d,
                                      fileUrl: dataUrl,
                                      fileName: file.name,
                                      status: 'Verified & Active',
                                    }
                                  : d
                              ),
                            });
                          }}
                        />
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </form>
        )}

        {/* TAB 5: CUSTOMER ENQUIRIES */}
        {activeTab === 'enquiries' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
            <h2 className="font-display text-xl font-bold text-[#0A2540]">
              Customer Contact Form Enquiries
            </h2>
            {db.enquiries.length === 0 ? (
              <p className="text-sm text-slate-500">No enquiries received yet.</p>
            ) : (
              <div className="space-y-3">
                {db.enquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="p-4 rounded-2xl bg-[#F5F9FC] border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-sm text-[#0A2540]">{enq.name}</span>
                        <span className="text-xs text-slate-500">{enq.phone}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                            enq.status === 'New'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {enq.status}
                        </span>
                      </div>
                      {enq.subject && (
                        <div className="text-xs font-semibold text-[#0D9488]">{enq.subject}</div>
                      )}
                      <p className="text-sm text-slate-600">{enq.message}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleEnquiryStatus(enq.id)}
                      className="shrink-0 px-4 py-2 rounded-full bg-white border border-slate-300 text-xs font-semibold text-[#0A2540] hover:border-[#0D9488] cursor-pointer"
                    >
                      Mark as {enq.status === 'New' ? 'Resolved' : 'New'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* MEDICINE ADD/EDIT MODAL */}
      {editingMed && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A2540]/60 backdrop-blur-sm"
          onClick={() => setEditingMed(null)}
        >
          <form
            onSubmit={handleSaveMedicine}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="font-display text-xl font-bold text-[#0A2540]">
                {db.medicines.some((m) => m.id === editingMed.id)
                  ? 'Edit Medicine Record'
                  : 'Add New Medicine Record'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingMed(null)}
                className="p-2 rounded-full border border-slate-200 text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Medicine Name *
                </label>
                <input
                  type="text"
                  required
                  value={editingMed.medicineName}
                  onChange={(e) =>
                    setEditingMed({ ...editingMed, medicineName: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#F5F9FC] border border-slate-200"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Brand Name *
                </label>
                <input
                  type="text"
                  required
                  value={editingMed.brandName}
                  onChange={(e) => setEditingMed({ ...editingMed, brandName: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#F5F9FC] border border-slate-200"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Generic Name / Composition *
                </label>
                <input
                  type="text"
                  required
                  value={editingMed.genericName}
                  onChange={(e) =>
                    setEditingMed({ ...editingMed, genericName: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#F5F9FC] border border-slate-200"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Manufacturer *
                </label>
                <input
                  type="text"
                  required
                  value={editingMed.manufacturer}
                  onChange={(e) =>
                    setEditingMed({ ...editingMed, manufacturer: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#F5F9FC] border border-slate-200"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Category</label>
                <select
                  value={editingMed.category}
                  onChange={(e) =>
                    setEditingMed({
                      ...editingMed,
                      category: e.target.value as MedicineCategory,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#F5F9FC] border border-slate-200"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Stock Status
                </label>
                <select
                  value={editingMed.stockStatus}
                  onChange={(e) =>
                    setEditingMed({ ...editingMed, stockStatus: e.target.value as StockStatus })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#F5F9FC] border border-slate-200"
                >
                  <option value="In Stock">In Stock</option>
                  <option value="Low Stock">Low Stock</option>
                  <option value="Out of Stock">Out of Stock</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  MRP (₹) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={editingMed.mrp}
                  onChange={(e) =>
                    setEditingMed({ ...editingMed, mrp: parseFloat(e.target.value) || 0 })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#F5F9FC] border border-slate-200"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">PTR (₹)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={editingMed.ptr ?? ''}
                    onChange={(e) =>
                      setEditingMed({
                        ...editingMed,
                        ptr: e.target.value ? parseFloat(e.target.value) : null,
                      })
                    }
                    placeholder="Optional"
                    className="w-full px-3 py-2 rounded-xl bg-[#F5F9FC] border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">PTC (₹)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={editingMed.ptc ?? ''}
                    onChange={(e) =>
                      setEditingMed({
                        ...editingMed,
                        ptc: e.target.value ? parseFloat(e.target.value) : null,
                      })
                    }
                    placeholder="Optional"
                    className="w-full px-3 py-2 rounded-xl bg-[#F5F9FC] border border-slate-200"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Pack Size
                </label>
                <input
                  type="text"
                  value={editingMed.packSize}
                  onChange={(e) => setEditingMed({ ...editingMed, packSize: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#F5F9FC] border border-slate-200"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Schedule / Dispensing Type
                </label>
                <select
                  value={editingMed.scheduleType}
                  onChange={(e) => {
                    const st = e.target.value as ScheduleType;
                    setEditingMed({
                      ...editingMed,
                      scheduleType: st,
                      requiresPrescription: st !== 'OTC / Wellness',
                    });
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-[#F5F9FC] border border-slate-200"
                >
                  <option value="Schedule H (Rx Required)">Schedule H (Rx Required)</option>
                  <option value="Schedule H1 (Rx Required)">Schedule H1 (Rx Required)</option>
                  <option value="OTC / Wellness">OTC / Wellness</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Stock Note / Quantity Label
                </label>
                <input
                  type="text"
                  value={editingMed.stockQuantityLabel}
                  onChange={(e) =>
                    setEditingMed({ ...editingMed, stockQuantityLabel: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#F5F9FC] border border-slate-200"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Description / Usage Note
                </label>
                <textarea
                  rows={2}
                  value={editingMed.description}
                  onChange={(e) => setEditingMed({ ...editingMed, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#F5F9FC] border border-slate-200"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingMed(null)}
                className="px-4 py-2 rounded-full border border-slate-300 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-[#0A2540] hover:bg-[#0D9488] text-white text-xs font-semibold cursor-pointer"
              >
                Save Medicine Record
              </button>
            </div>
          </form>
        </div>
      )}

      {/* PHARMACIST EDIT MODAL */}
      {editingPharmacist && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A2540]/60 backdrop-blur-sm"
          onClick={() => setEditingPharmacist(null)}
        >
          <form
            onSubmit={handleSavePharmacist}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="font-display text-xl font-bold text-[#0A2540]">
                Pharmacist Profile &amp; Photo
              </h3>
              <button
                type="button"
                onClick={() => setEditingPharmacist(null)}
                className="p-2 rounded-full border border-slate-200 text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-4">
              <img
                src={editingPharmacist.photoUrl}
                alt="Pharmacist preview"
                className="w-20 h-20 rounded-2xl object-cover border border-slate-200 bg-[#F5F9FC]"
              />
              <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F5F9FC] border border-slate-300 text-xs font-semibold cursor-pointer hover:border-[#0D9488]">
                <Upload className="w-4 h-4 text-[#0D9488]" />
                Upload New Photograph
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const dataUrl = await readFileAsDataUrl(file);
                    setEditingPharmacist({ ...editingPharmacist, photoUrl: dataUrl });
                  }}
                />
              </label>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={editingPharmacist.name}
                  onChange={(e) =>
                    setEditingPharmacist({ ...editingPharmacist, name: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#F5F9FC] border border-slate-200"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Role</label>
                <input
                  type="text"
                  required
                  value={editingPharmacist.role}
                  onChange={(e) =>
                    setEditingPharmacist({ ...editingPharmacist, role: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#F5F9FC] border border-slate-200"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Pharmacy Registration Number *
                </label>
                <input
                  type="text"
                  required
                  value={editingPharmacist.registrationNumber}
                  onChange={(e) =>
                    setEditingPharmacist({
                      ...editingPharmacist,
                      registrationNumber: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#F5F9FC] border border-slate-200 font-mono-code"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Credentials
                </label>
                <input
                  type="text"
                  value={editingPharmacist.credentials}
                  onChange={(e) =>
                    setEditingPharmacist({ ...editingPharmacist, credentials: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#F5F9FC] border border-slate-200"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Short Professional Introduction
                </label>
                <textarea
                  rows={3}
                  value={editingPharmacist.introduction}
                  onChange={(e) =>
                    setEditingPharmacist({ ...editingPharmacist, introduction: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#F5F9FC] border border-slate-200"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingPharmacist(null)}
                className="px-4 py-2 rounded-full border border-slate-300 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-[#0A2540] hover:bg-[#0D9488] text-white text-xs font-semibold cursor-pointer"
              >
                Save Profile
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
};
