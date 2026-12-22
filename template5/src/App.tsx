import { useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { AdminDashboard } from './components/AdminDashboard';
import { ContactPage } from './components/ContactPage';
import { DocumentsPage } from './components/DocumentsPage';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { MedicineDetailModal } from './components/MedicineDetailModal';
import { MedicineDirectory } from './components/MedicineDirectory';
import { ActiveView, Navbar } from './components/Navbar';
import { PharmacistPage } from './components/PharmacistPage';
import {
  addEnquiryInDb,
  deleteMedicineInDb,
  deletePharmacistInDb,
  loadDatabase,
  logWeeklyAuditInDb,
  resetDatabase,
  toggleEnquiryStatusInDb,
  updateLicenceInDb,
  updatePharmacyInfoInDb,
  upsertMedicineInDb,
  upsertPharmacistInDb,
} from './services/pharmacyStore';
import { MedicineRecord, PharmacyDatabase } from './types/pharmacy';

const HASH_TO_VIEW: Record<string, ActiveView> = {
  '': 'home',
  '#/': 'home',
  '#/inventory': 'medicines',
  '#/pharmacist': 'pharmacist',
  '#/documents': 'documents',
  '#/about': 'about',
  '#/contact': 'contact',
  '#/admin': 'admin',
};

const VIEW_TO_HASH: Record<ActiveView, string> = {
  home: '#/',
  medicines: '#/inventory',
  pharmacist: '#/pharmacist',
  documents: '#/documents',
  about: '#/about',
  contact: '#/contact',
  admin: '#/admin',
};

function getInitialView(): ActiveView {
  return HASH_TO_VIEW[window.location.hash] ?? 'home';
}

export function App() {
  const [db, setDb] = useState<PharmacyDatabase>(() => loadDatabase());
  const [activeView, setActiveView] = useState<ActiveView>(getInitialView);
  const [directorySearchQuery, setDirectorySearchQuery] = useState('');
  const [selectedMedicine, setSelectedMedicine] = useState<MedicineRecord | null>(null);
  const [adminInitialTab, setAdminInitialTab] = useState<'medicines' | 'licence'>('medicines');

  useEffect(() => {
    const onHashChange = () => {
      const mapped = HASH_TO_VIEW[window.location.hash];
      if (mapped) setActiveView(mapped);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigateView = (view: ActiveView) => {
    if (view !== 'admin') setAdminInitialTab('medicines');
    setActiveView(view);
    window.location.hash = VIEW_TO_HASH[view];
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAdminDocuments = () => {
    setAdminInitialTab('licence');
    setActiveView('admin');
    window.location.hash = VIEW_TO_HASH.admin;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickSearchSubmit = (query: string) => {
    setDirectorySearchQuery(query);
    handleNavigateView('medicines');
  };

  const leadPharmacist = db.pharmacists.find((p) => p.isLead) ?? db.pharmacists[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB] text-[#0F172A]">
      <Navbar
        pharmacy={db.pharmacy}
        licence={db.licence}
        medicines={db.medicines}
        activeView={activeView}
        onNavigateView={handleNavigateView}
        onSelectMedicine={setSelectedMedicine}
        onQuickSearchSubmit={handleQuickSearchSubmit}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <HomePage
            pharmacy={db.pharmacy}
            licence={db.licence}
            leadPharmacist={leadPharmacist}
            medicines={db.medicines}
            onNavigateView={handleNavigateView}
            onSelectMedicine={setSelectedMedicine}
          />
        )}

        {activeView === 'medicines' && (
          <MedicineDirectory
            key={directorySearchQuery}
            medicines={db.medicines}
            weeklyAudits={db.weeklyAudits}
            lastWeeklyUpdateDate={db.pharmacy.lastWeeklyUpdateDate}
            initialSearch={directorySearchQuery}
            onSelectMedicine={setSelectedMedicine}
          />
        )}

        {activeView === 'pharmacist' && (
          <PharmacistPage
            pharmacists={db.pharmacists}
            onNavigateView={handleNavigateView}
          />
        )}

        {activeView === 'documents' && (
          <DocumentsPage
            licence={db.licence}
            pharmacy={db.pharmacy}
            onOpenAdminDocuments={handleOpenAdminDocuments}
          />
        )}

        {activeView === 'about' && (
          <AboutPage pharmacy={db.pharmacy} onNavigateView={handleNavigateView} />
        )}

        {activeView === 'contact' && (
          <ContactPage
            pharmacy={db.pharmacy}
            onSubmitEnquiry={(enq) => setDb((prev) => addEnquiryInDb(prev, enq))}
          />
        )}

        {activeView === 'admin' && (
          <AdminDashboard
            db={db}
            initialTab={adminInitialTab}
            onUpdatePharmacy={(updates) => setDb((prev) => updatePharmacyInfoInDb(prev, updates))}
            onUpdateLicence={(updates) => setDb((prev) => updateLicenceInDb(prev, updates))}
            onUpsertPharmacist={(member) => setDb((prev) => upsertPharmacistInDb(prev, member))}
            onDeletePharmacist={(id) => setDb((prev) => deletePharmacistInDb(prev, id))}
            onUpsertMedicine={(med) => setDb((prev) => upsertMedicineInDb(prev, med))}
            onDeleteMedicine={(id) => setDb((prev) => deleteMedicineInDb(prev, id))}
            onLogWeeklyAudit={(audit) => setDb((prev) => logWeeklyAuditInDb(prev, audit))}
            onToggleEnquiryStatus={(id) => setDb((prev) => toggleEnquiryStatusInDb(prev, id))}
            onResetDatabase={() => setDb(resetDatabase())}
            onExitAdmin={() => handleNavigateView('home')}
          />
        )}
      </main>

      {activeView !== 'admin' && (
        <Footer
          pharmacy={db.pharmacy}
          licence={db.licence}
          leadPharmacist={leadPharmacist}
          onNavigateView={handleNavigateView}
        />
      )}

      <MedicineDetailModal
        medicine={selectedMedicine}
        pharmacy={db.pharmacy}
        onClose={() => setSelectedMedicine(null)}
      />
    </div>
  );
}

export default App;
