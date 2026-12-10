import { useState, type FormEvent } from 'react';
import {
  Activity,
  Bot,
  Check,
  ChevronRight,
  ClipboardList,
  Clock,
  FileText,
  Pill,
  Plus,
  Send,
  Upload,
} from 'lucide-react';
import type {
  AssistantMessage,
  HealthRecord,
  HealthSection,
  MedicineReminder,
  Prescription,
  VitalMetric,
} from '../types/healthcare';
import { SAMPLE_ASSISTANT_PROMPTS } from '../data/sampleHealthcareData';
import { countTakenMedicines, getSampleAssistantReply } from '../utils/authValidation';
import { formatIsoDate, sortPrescriptionsNewestFirst } from '../utils/prescriptionUtils';
import { PrescriptionsView } from './PrescriptionsView';

interface HealthViewProps {
  activeSection: HealthSection;
  onChangeSection: (section: HealthSection) => void;
  records: HealthRecord[];
  prescriptions: Prescription[];
  selectedPrescriptionId: string | null;
  onSelectPrescription: (id: string | null) => void;
  isUploadModalOpen: boolean;
  onOpenUploadModal: () => void;
  onCloseUploadModal: () => void;
  onAddPrescription: (prescription: Prescription) => void;
  onDeletePrescription: (id: string) => void;
  vitals: VitalMetric[];
  medicines: MedicineReminder[];
  onToggleMedicine: (id: string) => void;
  onAddMedicine: (name: string, dosage: string, scheduleTime: string) => void;
  messages: AssistantMessage[];
  onSendAssistantMessage: (userText: string, assistantReply: string) => void;
}

const HEALTH_TABS: { id: HealthSection; label: string; icon: typeof FileText }[] = [
  { id: 'records', label: 'Records', icon: FileText },
  { id: 'prescriptions', label: 'Prescriptions', icon: ClipboardList },
  { id: 'vitals', label: 'IoT Vitals', icon: Activity },
  { id: 'medicines', label: 'Medicines', icon: Pill },
  { id: 'assistant', label: 'AI Assistant', icon: Bot },
];

export function HealthView({
  activeSection,
  onChangeSection,
  records,
  prescriptions,
  selectedPrescriptionId,
  onSelectPrescription,
  isUploadModalOpen,
  onOpenUploadModal,
  onCloseUploadModal,
  onAddPrescription,
  onDeletePrescription,
  vitals,
  medicines,
  onToggleMedicine,
  onAddMedicine,
  messages,
  onSendAssistantMessage,
}: HealthViewProps) {
  const [newMedName, setNewMedName] = useState('');
  const [newMedDosage, setNewMedDosage] = useState('');
  const [newMedTime, setNewMedTime] = useState('08:30 PM');
  const [medError, setMedError] = useState<string | null>(null);

  const [assistantInput, setAssistantInput] = useState('');
  const { taken, total } = countTakenMedicines(medicines);
  const latestPrescription = sortPrescriptionsNewestFirst(prescriptions)[0];

  const handleAddMedSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newMedName.trim() || !newMedDosage.trim()) {
      setMedError('Enter both medicine name and dosage.');
      return;
    }
    setMedError(null);
    onAddMedicine(newMedName.trim(), newMedDosage.trim(), newMedTime);
    setNewMedName('');
    setNewMedDosage('');
  };

  const handleAskAssistant = (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed) return;
    const reply = getSampleAssistantReply(trimmed);
    onSendAssistantMessage(trimmed, reply);
    setAssistantInput('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Health Hub</h1>
        <p className="text-sm text-slate-600 mt-1">
          View medical records, sample connected vitals, medicine schedules, and assistant guidance.
        </p>
      </div>

      {/* Section Segmented Control */}
      <div
        role="tablist"
        aria-label="Health sections"
        className="flex items-center gap-1.5 p-1.5 bg-slate-100 rounded-2xl overflow-x-auto"
      >
        {HEALTH_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSection === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChangeSection(tab.id)}
              className={`min-h-[42px] flex-1 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                isActive
                  ? 'bg-white text-teal-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. Health Records */}
      {activeSection === 'records' && (
        <section className="space-y-5">
          {/* Prescription Card inside Health Records */}
          <article className="bg-gradient-to-r from-sky-50 via-white to-teal-50/70 rounded-3xl border border-sky-200/80 p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-teal-700 text-white flex items-center justify-center shrink-0">
                <ClipboardList className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-teal-700">
                  {prescriptions.length}{' '}
                  {prescriptions.length === 1 ? 'document stored' : 'documents stored'}
                </p>
                <h2 className="text-lg font-bold text-slate-900">My Prescriptions</h2>
                <p className="text-sm text-slate-600">
                  {latestPrescription
                    ? `Latest: ${latestPrescription.title} · ${latestPrescription.doctorName} · ${formatIsoDate(
                        latestPrescription.prescriptionDate
                      )}`
                    : 'Store and view prescription photos or PDFs issued by your doctor.'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  onSelectPrescription(null);
                  onChangeSection('prescriptions');
                  onOpenUploadModal();
                }}
                className="min-h-[42px] px-4 py-2 rounded-xl border border-teal-700/25 bg-white hover:bg-teal-50 text-teal-800 text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <Upload className="w-4 h-4" aria-hidden="true" />
                <span>Upload</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectPrescription(null);
                  onChangeSection('prescriptions');
                }}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <span>Open Prescriptions</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {records.map((record) => (
              <article
                key={record.id}
                className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-2.5"
              >
                <p className="text-xs font-medium text-teal-700">
                  {record.category} · {record.date}
                </p>
                <h2 className="text-base font-bold text-slate-900">{record.title}</h2>
                <p className="text-xs text-slate-500">Provider: {record.provider}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{record.summary}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 1b. My Prescriptions */}
      {activeSection === 'prescriptions' && (
        <PrescriptionsView
          prescriptions={prescriptions}
          selectedPrescriptionId={selectedPrescriptionId}
          onSelectPrescription={onSelectPrescription}
          isUploadModalOpen={isUploadModalOpen}
          onOpenUploadModal={onOpenUploadModal}
          onCloseUploadModal={onCloseUploadModal}
          onAddPrescription={onAddPrescription}
          onDeletePrescription={onDeletePrescription}
        />
      )}

      {/* 2. IoT Health Monitoring */}
      {activeSection === 'vitals' && (
        <section className="space-y-4">
          <div className="rounded-2xl bg-sky-50 border border-sky-200/80 px-4 py-3 text-xs text-sky-900">
            Displaying sample personal sensor readings. Live Bluetooth/IoT hardware pairing is disabled in this preview.
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {vitals.map((vital) => (
              <article
                key={vital.id}
                className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">{vital.label}</h2>
                    <p className="text-xs text-slate-500">{vital.deviceName}</p>
                  </div>
                  <span className="text-xs font-semibold text-teal-700">{vital.trend}</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold font-mono tabular-nums text-slate-900">
                    {vital.value}
                  </span>
                  <span className="text-sm font-medium text-slate-500">{vital.unit}</span>
                </div>
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>{vital.rangeLabel}</span>
                  <span>{vital.updatedAt}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 3. Medicine Reminders */}
      {activeSection === 'medicines' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">Daily Doses</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Tap any medication to mark it as taken.
                </p>
              </div>
              <span className="text-sm font-mono tabular-nums font-semibold text-teal-700">
                {taken}/{total} taken
              </span>
            </div>

            <ul className="divide-y divide-slate-100">
              {medicines.map((med) => (
                <li key={med.id} className="py-2">
                  <button
                    type="button"
                    onClick={() => onToggleMedicine(med.id)}
                    aria-pressed={med.taken}
                    className="w-full min-h-[48px] flex items-center justify-between gap-3 text-left rounded-xl px-2.5 py-2 -mx-2 hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                          med.taken
                            ? 'bg-teal-700 border-teal-700 text-white'
                            : 'border-slate-300 bg-white text-transparent'
                        }`}
                        aria-hidden="true"
                      >
                        <Check className="w-3.5 h-3.5" strokeWidth={2.8} />
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-semibold truncate ${
                            med.taken ? 'line-through text-slate-400' : 'text-slate-900'
                          }`}
                        >
                          {med.name} · {med.dosage}
                        </p>
                        <p className="text-xs text-slate-500">{med.instructions}</p>
                      </div>
                    </div>
                    <span className="text-xs font-mono tabular-nums text-slate-500 inline-flex items-center gap-1 shrink-0">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {med.scheduleTime}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-1">Add Reminder</h2>
            <p className="text-xs text-slate-500 mb-4">
              Add a supplement or medication to today&apos;s sample schedule.
            </p>
            <form onSubmit={handleAddMedSubmit} className="space-y-3.5">
              <div>
                <label htmlFor="med-name" className="block text-xs font-medium text-slate-700 mb-1">
                  Medicine name
                </label>
                <input
                  id="med-name"
                  type="text"
                  value={newMedName}
                  onChange={(e) => setNewMedName(e.target.value)}
                  placeholder="e.g. Vitamin C"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-100 focus:border-teal-600"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="med-dosage" className="block text-xs font-medium text-slate-700 mb-1">
                    Dosage
                  </label>
                  <input
                    id="med-dosage"
                    type="text"
                    value={newMedDosage}
                    onChange={(e) => setNewMedDosage(e.target.value)}
                    placeholder="500 mg"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-100 focus:border-teal-600"
                  />
                </div>
                <div>
                  <label htmlFor="med-time" className="block text-xs font-medium text-slate-700 mb-1">
                    Time
                  </label>
                  <select
                    id="med-time"
                    value={newMedTime}
                    onChange={(e) => setNewMedTime(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-100 focus:border-teal-600"
                  >
                    <option value="08:00 AM">08:00 AM</option>
                    <option value="12:30 PM">12:30 PM</option>
                    <option value="06:00 PM">06:00 PM</option>
                    <option value="08:30 PM">08:30 PM</option>
                  </select>
                </div>
              </div>
              {medError && (
                <p role="alert" className="text-xs text-rose-600">
                  {medError}
                </p>
              )}
              <button
                type="submit"
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add Reminder</span>
              </button>
            </form>
          </div>
        </section>
      )}

      {/* 4. AI Health Assistant */}
      {activeSection === 'assistant' && (
        <section className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-teal-700 text-white flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">AI Health Assistant</h2>
                <p className="text-xs text-slate-500">
                  Sample wellness guide · Not a substitute for professional medical diagnosis
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-teal-700 text-white'
                      : 'bg-sky-50/80 text-slate-800 border border-sky-100'
                  }`}
                >
                  <p>{msg.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {SAMPLE_ASSISTANT_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => handleAskAssistant(prompt)}
                className="min-h-[36px] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-sky-50 hover:text-sky-800 text-xs font-medium text-slate-700 transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAskAssistant(assistantInput);
            }}
            className="flex items-center gap-2 pt-2"
          >
            <label htmlFor="assistant-query" className="sr-only">
              Ask AI Health Assistant
            </label>
            <input
              id="assistant-query"
              type="text"
              value={assistantInput}
              onChange={(e) => setAssistantInput(e.target.value)}
              placeholder="Ask about vitals, sleep, or medicines..."
              className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-100 focus:border-teal-600"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="min-w-[44px] min-h-[44px] px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white inline-flex items-center justify-center transition-colors shrink-0"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
