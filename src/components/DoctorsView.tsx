import { useState } from 'react';
import { Calendar, CheckCircle2, Clock, MapPin, Star, Video, X } from 'lucide-react';
import type { Appointment, Doctor } from '../types/healthcare';

interface DoctorsViewProps {
  doctors: Doctor[];
  appointments: Appointment[];
  onBookAppointment: (params: {
    doctor: Doctor;
    dateLabel: string;
    timeSlot: string;
    visitType: 'In-Person' | 'Video Visit';
  }) => void;
}

const SPECIALTIES = ['All', 'Cardiology', 'General Care', 'Dermatology', 'Pediatrics'] as const;
const DATE_OPTIONS = ['Today, Dec 5', 'Tomorrow, Dec 6', 'Mon, Dec 8'];

export function DoctorsView({
  doctors,
  appointments,
  onBookAppointment,
}: DoctorsViewProps) {
  const [selectedSpecialty, setSelectedSpecialty] = useState<(typeof SPECIALTIES)[number]>('All');
  const [bookingDoctor, setBookingDoctor] = useState<Doctor | null>(null);
  const [selectedDate, setSelectedDate] = useState(DATE_OPTIONS[0]);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [visitType, setVisitType] = useState<'In-Person' | 'Video Visit'>('In-Person');
  const [confirmedBanner, setConfirmedBanner] = useState<string | null>(null);

  const filteredDoctors =
    selectedSpecialty === 'All'
      ? doctors
      : doctors.filter((doc) => doc.specialty === selectedSpecialty);

  const openBookingModal = (doctor: Doctor) => {
    setBookingDoctor(doctor);
    setSelectedDate(DATE_OPTIONS[0]);
    setSelectedSlot(doctor.slots[0] || '10:00 AM');
    setVisitType('In-Person');
  };

  const handleConfirmBooking = () => {
    if (!bookingDoctor) return;
    onBookAppointment({
      doctor: bookingDoctor,
      dateLabel: selectedDate,
      timeSlot: selectedSlot,
      visitType,
    });
    setConfirmedBanner(
      `Appointment confirmed with ${bookingDoctor.name} on ${selectedDate} at ${selectedSlot} (${visitType}).`
    );
    setBookingDoctor(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Find a Doctor</h1>
          <p className="text-sm text-slate-600 mt-1">
            Browse specialists and reserve an in-person or video consultation.
          </p>
        </div>
        <p className="text-xs text-slate-500">
          {appointments.length} upcoming {appointments.length === 1 ? 'visit' : 'visits'}
        </p>
      </div>

      {confirmedBanner && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-teal-50 border border-teal-200 text-teal-950 text-sm"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-teal-700 shrink-0" aria-hidden="true" />
            <span>{confirmedBanner}</span>
          </div>
          <button
            type="button"
            onClick={() => setConfirmedBanner(null)}
            aria-label="Dismiss appointment confirmation"
            className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-teal-800 hover:bg-teal-100"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Specialty Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter doctors by specialty"
        className="flex items-center gap-2 overflow-x-auto pb-1"
      >
        {SPECIALTIES.map((specialty) => {
          const isActive = selectedSpecialty === specialty;
          return (
            <button
              key={specialty}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedSpecialty(specialty)}
              className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                isActive
                  ? 'bg-teal-700 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {specialty}
            </button>
          );
        })}
      </div>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {filteredDoctors.map((doctor) => (
          <article
            key={doctor.id}
            className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-5"
          >
            <div className="flex items-start gap-4">
              <div className="w-20 h-20 rounded-2xl bg-sky-50 overflow-hidden shrink-0 border border-slate-100">
                <img
                  src={doctor.portraitUrl}
                  alt={doctor.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <p className="text-xs font-medium text-teal-700">
                  {doctor.specialty} · {doctor.experienceYears} yrs exp
                </p>
                <h2 className="text-lg font-bold text-slate-900 truncate">{doctor.name}</h2>
                <p className="text-xs text-slate-500 flex items-center gap-1.5 truncate">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                  <span className="truncate">{doctor.clinic}</span>
                </p>
                <p className="text-xs text-slate-600 flex items-center gap-1 pt-0.5">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" aria-hidden="true" />
                  <span className="font-semibold text-slate-800 font-mono tabular-nums">
                    {doctor.rating}
                  </span>
                  <span className="text-slate-400">·</span>
                  <span>Next: {doctor.nextAvailable}</span>
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">{doctor.bio}</p>

            <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100">
              <span className="text-xs text-slate-500 inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-sky-600" aria-hidden="true" />
                <span>{doctor.slots.length} open slots</span>
              </span>
              <button
                type="button"
                onClick={() => openBookingModal(doctor)}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-700"
              >
                Book Appointment
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Appointment Booking Modal / Bottom Sheet */}
      {bookingDoctor && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <div className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl p-6 shadow-xl border border-slate-200 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-teal-700">{bookingDoctor.specialty}</p>
                <h2 id="booking-modal-title" className="text-lg font-bold text-slate-900">
                  Book with {bookingDoctor.name}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">{bookingDoctor.clinic}</p>
              </div>
              <button
                type="button"
                onClick={() => setBookingDoctor(null)}
                aria-label="Close booking sheet"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-700">Visit type</p>
              <div className="grid grid-cols-2 gap-2.5">
                {(['In-Person', 'Video Visit'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setVisitType(mode)}
                    className={`min-h-[44px] px-3 py-2 rounded-xl border text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors ${
                      visitType === mode
                        ? 'bg-sky-50 border-sky-600 text-sky-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {mode === 'Video Visit' ? (
                      <Video className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>{mode}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-700">Select day</p>
              <div className="grid grid-cols-3 gap-2">
                {DATE_OPTIONS.map((dateOpt) => (
                  <button
                    key={dateOpt}
                    type="button"
                    onClick={() => setSelectedDate(dateOpt)}
                    className={`min-h-[44px] px-2.5 py-2 rounded-xl border text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors ${
                      selectedDate === dateOpt
                        ? 'bg-teal-700 border-teal-700 text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{dateOpt}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-700">Available times</p>
              <div className="grid grid-cols-3 gap-2">
                {bookingDoctor.slots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-mono font-medium transition-colors ${
                      selectedSlot === slot
                        ? 'bg-teal-700 border-teal-700 text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setBookingDoctor(null)}
                className="flex-1 min-h-[46px] rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium text-sm transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmBooking}
                className="flex-1 min-h-[46px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm transition-colors"
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
