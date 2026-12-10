import { useState } from 'react';
import {
  ArrowLeft,
  Building2,
  Calendar,
  CheckCircle2,
  Download,
  FileText,
  Share2,
  Stethoscope,
  Trash2,
} from 'lucide-react';
import type { Prescription } from '../types/healthcare';
import { formatIsoDate } from '../utils/prescriptionUtils';

interface PrescriptionDetailViewProps {
  prescription: Prescription;
  onBack: () => void;
  onDelete: (id: string) => void;
}

export function PrescriptionDetailView({
  prescription,
  onBack,
  onDelete,
}: PrescriptionDetailViewProps) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const isRealPdfData =
    prescription.documentType === 'PDF' &&
    (prescription.fileUrl.startsWith('data:application/pdf') ||
      prescription.fileUrl.startsWith('blob:'));

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = prescription.fileUrl;
    link.download = prescription.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setActionMessage(`Downloaded ${prescription.fileName}.`);
  };

  const handleShare = async () => {
    const summaryText = `${prescription.title} · Issued by ${prescription.doctorName} on ${formatIsoDate(
      prescription.prescriptionDate
    )}`;

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: prescription.title,
          text: summaryText,
        });
        setActionMessage('Prescription details shared.');
        return;
      } catch {
        // User cancelled or share unsupported in sandbox; fall back cleanly.
      }
    }

    if (
      typeof navigator !== 'undefined' &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === 'function'
    ) {
      try {
        await navigator.clipboard.writeText(summaryText);
        setActionMessage('Prescription summary copied to clipboard for sharing.');
        return;
      } catch {
        // Ignore clipboard denial in restricted iframe
      }
    }

    setActionMessage(`Ready to share: ${summaryText}`);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-3 -ml-3 rounded-xl text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 inline-flex items-center gap-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to My Prescriptions</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleDownload}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-900 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
          >
            <Share2 className="w-4 h-4" aria-hidden="true" />
            <span>Share</span>
          </button>

          {!confirmingDelete ? (
            <button
              type="button"
              onClick={() => setConfirmingDelete(true)}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-rose-200 bg-rose-50/70 hover:bg-rose-100 text-rose-700 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>Delete</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-2 bg-rose-50 border border-rose-200 rounded-xl px-3 py-1.5">
              <span className="text-xs font-medium text-rose-800">Delete document?</span>
              <button
                type="button"
                onClick={() => onDelete(prescription.id)}
                className="min-h-[34px] px-3 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition-colors"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmingDelete(false)}
                className="min-h-[34px] px-2.5 rounded-lg text-xs font-medium text-slate-700 hover:bg-white transition-colors"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {actionMessage && (
        <div
          role="status"
          className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-teal-50 border border-teal-200 text-sm text-teal-950"
        >
          <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
          <span>{actionMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Document Viewer */}
        <section className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-4 sm:p-6 shadow-xs space-y-3">
          <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 min-w-0">
              <FileText className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
              <span className="truncate">{prescription.fileName}</span>
            </span>
            <span className="whitespace-nowrap shrink-0">{prescription.documentType} Document</span>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 overflow-hidden flex items-center justify-center min-h-[280px]">
            {isRealPdfData ? (
              <iframe
                title={prescription.title}
                src={prescription.fileUrl}
                className="w-full h-[460px] bg-white"
              />
            ) : (
              <img
                src={prescription.fileUrl}
                alt={prescription.title}
                referrerPolicy="no-referrer"
                className="w-full max-h-[460px] object-contain bg-slate-50"
              />
            )}
          </div>
        </section>

        {/* Metadata Panel */}
        <section className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-5">
          <div>
            <p className="text-xs font-medium text-teal-700">
              {prescription.documentType} · Issued {formatIsoDate(prescription.prescriptionDate)}
            </p>
            <h1 className="text-xl font-bold text-slate-900 mt-1">
              {prescription.title}
            </h1>
          </div>

          <dl className="divide-y divide-slate-100 text-sm">
            <div className="py-3 flex items-center justify-between gap-3">
              <dt className="text-slate-500 inline-flex items-center gap-2">
                <Stethoscope className="w-4 h-4 text-teal-700" aria-hidden="true" />
                <span>Doctor</span>
              </dt>
              <dd className="font-semibold text-slate-900 text-right">
                {prescription.doctorName}
              </dd>
            </div>

            {prescription.clinicName && (
              <div className="py-3 flex items-center justify-between gap-3">
                <dt className="text-slate-500 inline-flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-sky-700" aria-hidden="true" />
                  <span>Clinic / Hospital</span>
                </dt>
                <dd className="font-medium text-slate-900 text-right">
                  {prescription.clinicName}
                </dd>
              </div>
            )}

            <div className="py-3 flex items-center justify-between gap-3">
              <dt className="text-slate-500 inline-flex items-center gap-2">
                <Calendar className="w-4 h-4 text-sky-700" aria-hidden="true" />
                <span>Prescription date</span>
              </dt>
              <dd className="font-mono font-medium text-slate-900">
                {formatIsoDate(prescription.prescriptionDate)}
              </dd>
            </div>

            <div className="py-3 flex items-center justify-between gap-3">
              <dt className="text-slate-500">Date uploaded</dt>
              <dd className="font-mono text-slate-700">
                {formatIsoDate(prescription.uploadedAt)}
              </dd>
            </div>
          </dl>

          {prescription.notes && (
            <div className="rounded-2xl bg-sky-50/70 border border-sky-100 p-4 space-y-1">
              <p className="text-xs font-semibold text-sky-900">Notes</p>
              <p className="text-sm text-slate-700 leading-relaxed">{prescription.notes}</p>
            </div>
          )}

          <p className="text-xs text-slate-500 leading-relaxed">
            Stored document record for reference only. Always follow instructions issued directly by your qualified healthcare professional.
          </p>
        </section>
      </div>
    </div>
  );
}
