import { useState } from 'react';
import {
  CheckCircle2,
  Eye,
  FileText,
  Image as ImageIcon,
  Search,
  Upload,
  X,
} from 'lucide-react';
import type { Prescription } from '../types/healthcare';
import {
  extractUniqueDoctors,
  filterPrescriptions,
  formatIsoDate,
} from '../utils/prescriptionUtils';
import { PrescriptionDetailView } from './PrescriptionDetailView';
import { UploadPrescriptionModal } from './UploadPrescriptionModal';

interface PrescriptionsViewProps {
  prescriptions: Prescription[];
  selectedPrescriptionId: string | null;
  onSelectPrescription: (id: string | null) => void;
  isUploadModalOpen: boolean;
  onOpenUploadModal: () => void;
  onCloseUploadModal: () => void;
  onAddPrescription: (prescription: Prescription) => void;
  onDeletePrescription: (id: string) => void;
}

export function PrescriptionsView({
  prescriptions,
  selectedPrescriptionId,
  onSelectPrescription,
  isUploadModalOpen,
  onOpenUploadModal,
  onCloseUploadModal,
  onAddPrescription,
  onDeletePrescription,
}: PrescriptionsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [doctorFilter, setDoctorFilter] = useState('ALL');
  const [dateFilter, setDateFilter] = useState('');
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  const selectedPrescription = selectedPrescriptionId
    ? prescriptions.find((item) => item.id === selectedPrescriptionId) || null
    : null;

  const uniqueDoctors = extractUniqueDoctors(prescriptions);
  const filteredPrescriptions = filterPrescriptions(
    prescriptions,
    searchQuery,
    doctorFilter,
    dateFilter
  );

  const hasActiveFilters =
    Boolean(searchQuery.trim()) || doctorFilter !== 'ALL' || Boolean(dateFilter);

  const handleClearFilters = () => {
    setSearchQuery('');
    setDoctorFilter('ALL');
    setDateFilter('');
  };

  const handleSaveUpload = (newRx: Prescription) => {
    onAddPrescription(newRx);
    setStatusBanner(
      `Prescription "${newRx.title}" uploaded and added to your prescription history.`
    );
  };

  const handleDelete = (id: string) => {
    const target = prescriptions.find((item) => item.id === id);
    onDeletePrescription(id);
    onSelectPrescription(null);
    setStatusBanner(
      target
        ? `Removed "${target.title}" from your prescription history.`
        : 'Prescription deleted.'
    );
  };

  if (selectedPrescription) {
    return (
      <PrescriptionDetailView
        prescription={selectedPrescription}
        onBack={() => onSelectPrescription(null)}
        onDelete={handleDelete}
      />
    );
  }

  return (
    <div className="space-y-5">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            My Prescriptions
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Store and organize prescriptions issued by qualified healthcare professionals.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenUploadModal}
          className="min-h-[46px] px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-700"
        >
          <Upload className="w-4 h-4" aria-hidden="true" />
          <span>Upload Prescription</span>
        </button>
      </div>

      {/* Confirmation Banner */}
      {statusBanner && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-teal-50 border border-teal-200 text-teal-950 text-sm"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-teal-700 shrink-0" aria-hidden="true" />
            <span>{statusBanner}</span>
          </div>
          <button
            type="button"
            onClick={() => setStatusBanner(null)}
            aria-label="Dismiss prescription status message"
            className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-teal-800 hover:bg-teal-100"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Search & Filter Controls */}
      {prescriptions.length > 0 && (
        <div className="bg-white rounded-3xl border border-slate-200/90 p-4 shadow-xs flex flex-col md:flex-row md:items-end gap-3">
          <div className="flex-1 min-w-0">
            <label
              htmlFor="rx-search"
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              Search prescriptions
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="rx-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, doctor, or clinic..."
                className="w-full min-h-[42px] pl-10 pr-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:border-teal-600 focus:ring-teal-100"
              />
            </div>
          </div>

          <div className="w-full md:w-48 shrink-0">
            <label
              htmlFor="rx-filter-doctor"
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              Filter by doctor
            </label>
            <select
              id="rx-filter-doctor"
              value={doctorFilter}
              onChange={(e) => setDoctorFilter(e.target.value)}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:border-teal-600 focus:ring-teal-100"
            >
              <option value="ALL">All Doctors</option>
              {uniqueDoctors.map((doc) => (
                <option key={doc} value={doc}>
                  {doc}
                </option>
              ))}
            </select>
          </div>

          <div className="w-full md:w-44 shrink-0">
            <label
              htmlFor="rx-filter-date"
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              Filter by date
            </label>
            <input
              id="rx-filter-date"
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:border-teal-600 focus:ring-teal-100"
            />
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="w-full md:w-auto min-h-[42px] px-3.5 rounded-xl text-xs font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 transition-colors whitespace-nowrap shrink-0"
            >
              Clear
            </button>
          )}
        </div>
      )}

      {/* Empty States or Prescription History Cards */}
      {prescriptions.length === 0 ? (
        <section className="bg-white rounded-3xl border border-slate-200/90 p-8 sm:p-10 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center mx-auto">
            <FileText className="w-7 h-7" aria-hidden="true" />
          </div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h2 className="text-lg font-bold text-slate-900">
              No prescriptions uploaded yet
            </h2>
            <p className="text-sm text-slate-600">
              Upload photos or PDF copies of prescriptions from your doctor to keep them organized by date in one place.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenUploadModal}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
          >
            <Upload className="w-4 h-4" aria-hidden="true" />
            <span>Upload Prescription</span>
          </button>
        </section>
      ) : filteredPrescriptions.length === 0 ? (
        <section className="bg-white rounded-3xl border border-slate-200/90 p-8 text-center space-y-3">
          <h2 className="text-base font-bold text-slate-900">
            No matching prescriptions found
          </h2>
          <p className="text-sm text-slate-600">
            Try adjusting your search keywords, doctor filter, or date.
          </p>
          <button
            type="button"
            onClick={handleClearFilters}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-900 text-sm font-semibold transition-colors"
          >
            Clear Filters
          </button>
        </section>
      ) : (
        <section className="space-y-3" aria-label="Prescription history">
          <p className="text-xs text-slate-500">
            Showing {filteredPrescriptions.length} of {prescriptions.length}{' '}
            {prescriptions.length === 1 ? 'prescription' : 'prescriptions'} · Newest first
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPrescriptions.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-3xl border border-slate-200/90 p-5 shadow-xs flex flex-col justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  {/* Document Preview / Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-sky-50 border border-sky-100 overflow-hidden flex items-center justify-center shrink-0">
                    {item.documentType === 'Image' ? (
                      <img
                        src={item.fileUrl}
                        alt={`${item.title} preview`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-sky-700">
                        <FileText className="w-6 h-6" aria-hidden="true" />
                        <span className="text-[10px] font-mono font-semibold mt-0.5">
                          PDF
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-xs font-medium text-teal-700 inline-flex items-center gap-1.5">
                      {item.documentType === 'PDF' ? (
                        <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <ImageIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {item.documentType} · {formatIsoDate(item.prescriptionDate)}
                      </span>
                    </p>
                    <h2 className="text-base font-bold text-slate-900 truncate">
                      {item.title}
                    </h2>
                    <p className="text-sm text-slate-700 truncate">{item.doctorName}</p>
                    {item.clinicName && (
                      <p className="text-xs text-slate-500 truncate">{item.clinicName}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100">
                  <span className="text-xs text-slate-500">
                    Uploaded {formatIsoDate(item.uploadedAt)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectPrescription(item.id)}
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-900 text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Eye className="w-4 h-4" aria-hidden="true" />
                    <span>View</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <UploadPrescriptionModal
        isOpen={isUploadModalOpen}
        onClose={onCloseUploadModal}
        onSavePrescription={handleSaveUpload}
      />
    </div>
  );
}
