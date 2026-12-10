import { useState } from 'react';
import { Bell, Calendar, LogOut, Shield, Trash2, User } from 'lucide-react';
import type { Appointment, UserProfile } from '../types/healthcare';

interface ProfileViewProps {
  user: UserProfile;
  appointments: Appointment[];
  onCancelAppointment: (id: string) => void;
  onSignOut: () => void;
}

export function ProfileView({
  user,
  appointments,
  onCancelAppointment,
  onSignOut,
}: ProfileViewProps) {
  const [medAlerts, setMedAlerts] = useState(true);
  const [visitAlerts, setVisitAlerts] = useState(true);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Patient Profile</h1>
          <p className="text-sm text-slate-600 mt-1">
            Manage your personal health details, appointments, and notification preferences.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Patient Identity Card */}
        <section className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-700 to-sky-600 text-white flex items-center justify-center shrink-0">
              <User className="w-7 h-7" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 className="text-lg font-bold text-slate-900 truncate">{user.name}</h2>
              <p className="text-sm text-slate-500 truncate">{user.email}</p>
            </div>
          </div>

          <dl className="divide-y divide-slate-100 text-sm">
            <div className="py-3 flex items-center justify-between gap-3">
              <dt className="text-slate-500">Member ID</dt>
              <dd className="font-mono font-semibold text-slate-900">{user.memberId}</dd>
            </div>
            <div className="py-3 flex items-center justify-between gap-3">
              <dt className="text-slate-500">Blood Type</dt>
              <dd className="font-mono font-semibold text-teal-700">{user.bloodType}</dd>
            </div>
            <div className="py-3 flex items-center justify-between gap-3">
              <dt className="text-slate-500">Allergies</dt>
              <dd className="font-medium text-slate-900">{user.allergies}</dd>
            </div>
            <div className="py-3 flex items-center justify-between gap-3">
              <dt className="text-slate-500">Emergency Contact</dt>
              <dd className="font-medium text-slate-900 text-right">{user.emergencyContact}</dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={onSignOut}
            className="w-full min-h-[46px] px-4 py-2.5 rounded-xl border border-rose-200 bg-rose-50/70 hover:bg-rose-100 text-rose-700 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </section>

        {/* Appointments & Preferences */}
        <div className="lg:col-span-7 space-y-5">
          <section className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5">
              <Calendar className="w-5 h-5 text-teal-700" aria-hidden="true" />
              <h2 className="text-base font-bold text-slate-900">Upcoming Appointments</h2>
            </div>

            {appointments.length === 0 ? (
              <p className="text-sm text-slate-500 py-3">
                No upcoming appointments scheduled. Visit the Doctors tab to book a consultation.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {appointments.map((apt) => (
                  <li
                    key={apt.id}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 truncate">
                        {apt.doctorName} · {apt.specialty}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {apt.dateLabel} at {apt.timeSlot} · {apt.visitType} · {apt.clinic}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onCancelAppointment(apt.id)}
                      aria-label={`Cancel appointment with ${apt.doctorName}`}
                      className="min-w-[40px] min-h-[40px] px-2.5 rounded-xl text-slate-500 hover:text-rose-700 hover:bg-rose-50 inline-flex items-center justify-center transition-colors shrink-0"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5">
              <Bell className="w-5 h-5 text-sky-700" aria-hidden="true" />
              <h2 className="text-base font-bold text-slate-900">Care Notifications</h2>
            </div>

            <div className="divide-y divide-slate-100">
              <div className="py-3 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-slate-900">Medicine Reminders</p>
                  <p className="text-xs text-slate-500">Alert when a scheduled dose is due</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={medAlerts}
                  aria-label="Toggle medicine reminder notifications"
                  onClick={() => setMedAlerts((prev) => !prev)}
                  className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${
                    medAlerts ? 'bg-teal-700' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                      medAlerts ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div className="py-3 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-slate-900">Appointment Updates</p>
                  <p className="text-xs text-slate-500">Reminders 24 hours before a visit</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={visitAlerts}
                  aria-label="Toggle appointment update notifications"
                  onClick={() => setVisitAlerts((prev) => !prev)}
                  className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${
                    visitAlerts ? 'bg-teal-700' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                      visitAlerts ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs text-slate-500">
              <Shield className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
              <span>Sample patient data stored locally in this preview session.</span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
