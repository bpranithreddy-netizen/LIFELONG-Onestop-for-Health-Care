import { useRef, useState } from 'react';
import { BottomNav, TopHeader } from './components/BottomNav';
import { DoctorsView } from './components/DoctorsView';
import { HealthView } from './components/HealthView';
import { HomeDashboard } from './components/HomeDashboard';
import { LoginScreen } from './components/LoginScreen';
import { ProfileView } from './components/ProfileView';
import { RegisterScreen } from './components/RegisterScreen';
import {
  DEFAULT_USER_PROFILE,
  INITIAL_APPOINTMENTS,
  INITIAL_ASSISTANT_MESSAGES,
  INITIAL_MEDICINE_REMINDERS,
  SAMPLE_DOCTORS,
  SAMPLE_HEALTH_RECORDS,
  SAMPLE_VITALS,
} from './data/sampleHealthcareData';
import { LocalPrescriptionStorage } from './services/prescriptionStorage';
import type {
  AppTab,
  Appointment,
  AssistantMessage,
  AuthScreen,
  Doctor,
  HealthSection,
  MedicineReminder,
  Prescription,
  UserProfile,
} from './types/healthcare';
import {
  createBookedAppointment,
  extractDisplayNameFromEmail,
  toggleMedicineTaken,
} from './utils/authValidation';

function shouldAutostartDashboard(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('autostart') === '1';
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(shouldAutostartDashboard);
  const [authScreen, setAuthScreen] = useState<AuthScreen>('login');
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [healthSection, setHealthSection] = useState<HealthSection>('records');

  const prescriptionRepoRef = useRef(new LocalPrescriptionStorage());
  const [user, setUser] = useState<UserProfile>(DEFAULT_USER_PROFILE);
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [medicines, setMedicines] = useState<MedicineReminder[]>(INITIAL_MEDICINE_REMINDERS);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(() =>
    prescriptionRepoRef.current.list()
  );
  const [selectedPrescriptionId, setSelectedPrescriptionId] = useState<string | null>(null);
  const [isUploadPrescriptionOpen, setIsUploadPrescriptionOpen] = useState(false);
  const [assistantMessages, setAssistantMessages] = useState<AssistantMessage[]>(
    INITIAL_ASSISTANT_MESSAGES
  );

  const handleLoginSuccess = (email: string) => {
    setUser((prev) => ({
      ...prev,
      name: extractDisplayNameFromEmail(email),
      email,
    }));
    setIsAuthenticated(true);
    setActiveTab('home');
  };

  const handleRegisterSuccess = (fullName: string, email: string) => {
    setUser((prev) => ({
      ...prev,
      name: fullName,
      email,
    }));
    setIsAuthenticated(true);
    setActiveTab('home');
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
    setAuthScreen('login');
    setActiveTab('home');
  };

  const handleToggleMedicine = (id: string) => {
    setMedicines((prev) => toggleMedicineTaken(prev, id));
  };

  const handleAddMedicine = (name: string, dosage: string, scheduleTime: string) => {
    setMedicines((prev) => [
      ...prev,
      {
        id: `med-${Date.now()}`,
        name,
        dosage,
        scheduleTime,
        instructions: 'Scheduled daily dose',
        taken: false,
      },
    ]);
  };

  const handleBookAppointment = (params: {
    doctor: Doctor;
    dateLabel: string;
    timeSlot: string;
    visitType: 'In-Person' | 'Video Visit';
  }) => {
    const booked = createBookedAppointment(params);
    setAppointments((prev) => [booked, ...prev]);
  };

  const handleCancelAppointment = (id: string) => {
    setAppointments((prev) => prev.filter((item) => item.id !== id));
  };

  const handleOpenHealthSection = (section: HealthSection) => {
    setHealthSection(section);
    setActiveTab('health');
  };

  const handleOpenPrescriptions = (openUpload = false) => {
    setSelectedPrescriptionId(null);
    setHealthSection('prescriptions');
    setActiveTab('health');
    if (openUpload) {
      setIsUploadPrescriptionOpen(true);
    }
  };

  const handleAddPrescription = (prescription: Prescription) => {
    setPrescriptions(prescriptionRepoRef.current.upload(prescription));
  };

  const handleDeletePrescription = (id: string) => {
    setPrescriptions(prescriptionRepoRef.current.remove(id));
  };

  const handleSendAssistantMessage = (userText: string, assistantReply: string) => {
    const timestamp = 'Just now';
    setAssistantMessages((prev) => [
      ...prev,
      {
        id: `msg-user-${Date.now()}`,
        sender: 'user',
        text: userText,
        timestamp,
      },
      {
        id: `msg-bot-${Date.now() + 1}`,
        sender: 'assistant',
        text: assistantReply,
        timestamp,
      },
    ]);
  };

  if (!isAuthenticated) {
    if (authScreen === 'register') {
      return (
        <RegisterScreen
          onRegisterSuccess={handleRegisterSuccess}
          onNavigateLogin={() => setAuthScreen('login')}
        />
      );
    }

    return (
      <LoginScreen
        onLoginSuccess={handleLoginSuccess}
        onNavigateRegister={() => setAuthScreen('register')}
      />
    );
  }

  return (
    <div className="h-dvh overflow-hidden bg-slate-50/70 text-slate-900 flex flex-col">
      <main className="flex-1 overflow-y-auto">
        <TopHeader
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onQuickBook={() => setActiveTab('doctors')}
        />

        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-3 pb-6 md:py-6">
          {activeTab === 'home' && (
            <HomeDashboard
              user={user}
              appointments={appointments}
              vitals={SAMPLE_VITALS}
              medicines={medicines}
              prescriptionCount={prescriptions.length}
              onToggleMedicine={handleToggleMedicine}
              onOpenDoctors={() => setActiveTab('doctors')}
              onOpenHealthSection={handleOpenHealthSection}
              onOpenPrescriptions={handleOpenPrescriptions}
            />
          )}

          {activeTab === 'doctors' && (
            <DoctorsView
              doctors={SAMPLE_DOCTORS}
              appointments={appointments}
              onBookAppointment={handleBookAppointment}
            />
          )}

          {activeTab === 'health' && (
            <HealthView
              activeSection={healthSection}
              onChangeSection={(section) => {
                setSelectedPrescriptionId(null);
                setHealthSection(section);
              }}
              records={SAMPLE_HEALTH_RECORDS}
              prescriptions={prescriptions}
              selectedPrescriptionId={selectedPrescriptionId}
              onSelectPrescription={setSelectedPrescriptionId}
              isUploadModalOpen={isUploadPrescriptionOpen}
              onOpenUploadModal={() => setIsUploadPrescriptionOpen(true)}
              onCloseUploadModal={() => setIsUploadPrescriptionOpen(false)}
              onAddPrescription={handleAddPrescription}
              onDeletePrescription={handleDeletePrescription}
              vitals={SAMPLE_VITALS}
              medicines={medicines}
              onToggleMedicine={handleToggleMedicine}
              onAddMedicine={handleAddMedicine}
              messages={assistantMessages}
              onSendAssistantMessage={handleSendAssistantMessage}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileView
              user={user}
              appointments={appointments}
              onCancelAppointment={handleCancelAppointment}
              onSignOut={handleSignOut}
            />
          )}
        </div>
      </main>

      <BottomNav activeTab={activeTab} onSelectTab={setActiveTab} />
    </div>
  );
}
