import {
  Activity,
  Bot,
  CalendarPlus,
  Check,
  ChevronRight,
  ClipboardList,
  Clock,
  Pill,
  Stethoscope,
  Upload,
} from 'lucide-react';
import type {
  Appointment,
  HealthSection,
  MedicineReminder,
  UserProfile,
  VitalMetric,
} from '../types/healthcare';
import { countTakenMedicines } from '../utils/authValidation';

interface HomeDashboardProps {
  user: UserProfile;
  appointments: Appointment[];
  vitals: VitalMetric[];
  medicines: MedicineReminder[];
  prescriptionCount: number;
  onToggleMedicine: (id: string) => void;
  onOpenDoctors: () => void;
  onOpenHealthSection: (section: HealthSection) => void;
  onOpenPrescriptions: (openUpload?: boolean) => void;
}

export function HomeDashboard({
  user,
  appointments,
  vitals,
  medicines,
  prescriptionCount,
  onToggleMedicine,
  onOpenDoctors,
  onOpenHealthSection,
  onOpenPrescriptions,
}: HomeDashboardProps) {
  const nextAppointment = appointments[0];
  const { taken, total } = countTakenMedicines(medicines);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pt-1">
        <div>
          <p className="text-sm font-medium text-teal-700">Personal Care Dashboard</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-0.5">
            Welcome, {user.name}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Review your upcoming care, daily medicines, and health metrics at a glance.
          </p>
        </div>
        <div className="text-xs text-slate-500 whitespace-nowrap">
          Member ID <span className="font-mono font-medium text-slate-700">{user.memberId}</span>
        </div>
      </section>

      {/* Quick Prescription Shortcut */}
      <section
        aria-label="Prescription shortcut"
        className="bg-white rounded-2xl border border-slate-200/90 px-4 py-3.5 sm:px-5 shadow-xs flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
            <ClipboardList className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-slate-900">My Prescriptions</p>
            <p className="text-xs text-slate-500">
              {prescriptionCount}{' '}
              {prescriptionCount === 1 ? 'saved prescription' : 'saved prescriptions'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOpenPrescriptions(true)}
            className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <Upload className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
            <span>Upload</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenPrescriptions(false)}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-900 text-xs font-semibold inline-flex items-center gap-1 transition-colors whitespace-nowrap"
          >
            <span>Open</span>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Main Responsive Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
        {/* 1. Doctor Appointment Booking Card (Primary Focal Anchor) */}
        <article className="lg:col-span-7 bg-gradient-to-br from-teal-700 via-teal-700 to-sky-700 text-white rounded-3xl p-6 shadow-sm flex flex-col justify-between gap-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-sky-100">
                <Stethoscope className="w-4 h-4" aria-hidden="true" />
                <span>Doctor Appointment Booking</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                {nextAppointment
                  ? `Next visit with ${nextAppointment.doctorName}`
                  : 'Schedule your next doctor consultation'}
              </h2>
              <p className="text-sm text-teal-50/90 max-w-lg">
                {nextAppointment
                  ? `${nextAppointment.specialty} · ${nextAppointment.clinic} · ${nextAppointment.dateLabel} at ${nextAppointment.timeSlot}`
                  : 'Choose a board-certified specialist for an in-person or video consultation.'}
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
              <CalendarPlus className="w-6 h-6 text-white" aria-hidden="true" />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/15">
            <div className="text-xs text-sky-100">
              {appointments.length === 0
                ? 'Same-day and next-day slots available'
                : `${appointments.length} confirmed ${
                    appointments.length === 1 ? 'appointment' : 'appointments'
                  }`}
            </div>
            <button
              type="button"
              onClick={onOpenDoctors}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white text-teal-800 hover:bg-sky-50 font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Book Appointment</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </article>

        {/* 2. IoT Health Monitoring Card */}
        <article className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
                <Activity className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="text-base font-bold text-slate-900 whitespace-nowrap">
                  IoT Health Monitoring
                </h2>
                <p className="text-xs text-slate-500">Sample wearable & cuff sync</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenHealthSection('vitals')}
              className="min-h-[40px] px-2.5 rounded-xl text-xs font-semibold text-sky-700 hover:bg-sky-50 transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <span>Details</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {vitals.slice(0, 3).map((metric) => (
              <div
                key={metric.id}
                className="rounded-2xl bg-slate-50 border border-slate-100 px-3.5 py-2.5 sm:p-3 flex items-center justify-between sm:block"
              >
                <div>
                  <p className="text-xs font-medium text-slate-600">{metric.label}</p>
                  <p className="text-[11px] text-teal-700 font-medium sm:hidden">
                    {metric.trend}
                  </p>
                </div>
                <div className="text-right sm:text-left sm:mt-1">
                  <p className="text-lg font-bold font-mono tabular-nums text-slate-900 leading-tight">
                    {metric.value}{' '}
                    <span className="text-xs font-sans font-normal text-slate-500 sm:hidden">
                      {metric.unit}
                    </span>
                  </p>
                  <p className="hidden sm:block text-[11px] text-teal-700 font-medium mt-0.5">
                    {metric.unit} · {metric.trend}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </article>

        {/* 3. Medicine Reminders Card */}
        <article className="lg:col-span-6 bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                <Pill className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">Medicine Reminders</h2>
                <p className="text-xs text-slate-500 font-mono tabular-nums">
                  {taken} of {total} taken today
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenHealthSection('medicines')}
              className="min-h-[40px] px-3 rounded-xl text-xs font-semibold text-teal-700 hover:bg-teal-50 transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <span>Schedule</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <ul className="divide-y divide-slate-100">
            {medicines.map((med) => (
              <li key={med.id} className="py-2.5 first:pt-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => onToggleMedicine(med.id)}
                  aria-pressed={med.taken}
                  className="w-full min-h-[44px] flex items-center justify-between gap-3 text-left rounded-xl px-2 py-1.5 -mx-2 hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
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
                        className={`text-sm font-medium truncate ${
                          med.taken ? 'line-through text-slate-400' : 'text-slate-900'
                        }`}
                      >
                        {med.name} · {med.dosage}
                      </p>
                      <p className="text-xs text-slate-500 truncate">{med.instructions}</p>
                    </div>
                  </div>
                  <span className="text-xs font-mono tabular-nums text-slate-500 inline-flex items-center gap-1 shrink-0">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    {med.scheduleTime}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </article>

        {/* 4. AI Health Assistant Card */}
        <article className="lg:col-span-6 bg-gradient-to-br from-sky-50 via-white to-teal-50/80 rounded-3xl border border-sky-200/80 p-6 shadow-xs flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-teal-700 text-white flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">AI Health Assistant</h2>
                <p className="text-xs text-slate-600">Instant sample care guidance</p>
              </div>
            </div>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed">
            Ask questions about your sample lab values, daily medicine timing, sleep habits, or mild symptom prep before a visit.
          </p>

          <button
            type="button"
            onClick={() => onOpenHealthSection('assistant')}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-700"
          >
            <span>Open AI Assistant</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </article>
      </div>
    </div>
  );
}
