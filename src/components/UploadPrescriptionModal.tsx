import { useState, type ChangeEvent, type FormEvent } from 'react';
import { FileText, Image as ImageIcon, Upload, X } from 'lucide-react';
import type { Prescription } from '../types/healthcare';
import { readFileAsDataUrl } from '../services/prescriptionStorage';
import {
  detectDocumentType,
  validatePrescriptionUpload,
} from '../utils/prescriptionUtils';

interface UploadPrescriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSavePrescription: (prescription: Prescription) => void;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function UploadPrescriptionModal({
  isOpen,
  onClose,
  onSavePrescription,
}: UploadPrescriptionModalProps) {
  const [title, setTitle] = useState('');
  const [doctorName, setDoctorName] = useState('');
  const [clinicName, setClinicName] = useState('');
  const [prescriptionDate, setPrescriptionDate] = useState(getTodayIsoDate());
  const [notes, setNotes] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<
    Partial<Record<'title' | 'doctorName' | 'prescriptionDate' | 'file', string>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setSelectedFile(file);
    if (errors.file) {
      setErrors((prev) => ({ ...prev, file: undefined }));
    }
  };

  const resetAndClose = () => {
    setTitle('');
    setDoctorName('');
    setClinicName('');
    setPrescriptionDate(getTodayIsoDate());
    setNotes('');
    setSelectedFile(null);
    setErrors({});
    onClose();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const fileName = selectedFile?.name || '';
    const fileMimeType = selectedFile?.type || '';
    const validation = validatePrescriptionUpload({
      title,
      doctorName,
      clinicName,
      prescriptionDate,
      fileName,
      fileMimeType,
      notes,
    });

    if (!validation.isValid || !selectedFile) {
      setErrors(validation.errors);
      return;
    }

    const docType = detectDocumentType(fileName, fileMimeType);
    if (!docType) {
      setErrors({
        file: 'Only image files (JPG, PNG, WEBP) or PDF documents are supported.',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const fileUrl = await readFileAsDataUrl(selectedFile);
      const id = `rx-${Date.now()}`;
      const newPrescription: Prescription = {
        id,
        title: title.trim(),
        doctorName: doctorName.trim(),
        clinicName: clinicName.trim() || undefined,
        prescriptionDate,
        uploadedAt: getTodayIsoDate(),
        documentType: docType,
        fileName,
        fileUrl,
        notes: notes.trim() || undefined,
        storageKey: `prescriptions/local/${id}`,
      };
      onSavePrescription(newPrescription);
      resetAndClose();
    } catch {
      setErrors({ file: 'Could not read the selected file. Please try another file.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const detectedPreviewType = selectedFile
    ? detectDocumentType(selectedFile.name, selectedFile.type)
    : null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-prescription-title"
    >
      <div className="bg-white w-full sm:max-w-lg max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl p-6 shadow-xl border border-slate-200 space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="upload-prescription-title"
              className="text-lg font-bold text-slate-900"
            >
              Upload Prescription
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Store a prescription issued by a qualified healthcare professional.
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close upload prescription form"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="rx-title"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Prescription title
            </label>
            <input
              id="rx-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
              }}
              placeholder="e.g. Cardiology Follow-Up Prescription"
              aria-invalid={Boolean(errors.title)}
              className={`w-full min-h-[44px] px-3.5 py-2 rounded-xl border text-sm text-slate-900 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 ${
                errors.title
                  ? 'border-rose-400 focus:ring-rose-200'
                  : 'border-slate-200 focus:border-teal-600 focus:ring-teal-100'
              }`}
            />
            {errors.title && (
              <p role="alert" className="text-xs text-rose-600 mt-1">
                {errors.title}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="rx-doctor"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Doctor&apos;s name
              </label>
              <input
                id="rx-doctor"
                type="text"
                value={doctorName}
                onChange={(e) => {
                  setDoctorName(e.target.value);
                  if (errors.doctorName) {
                    setErrors((prev) => ({ ...prev, doctorName: undefined }));
                  }
                }}
                placeholder="e.g. Dr. Sarah Jenkins"
                aria-invalid={Boolean(errors.doctorName)}
                className={`w-full min-h-[44px] px-3.5 py-2 rounded-xl border text-sm text-slate-900 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 ${
                  errors.doctorName
                    ? 'border-rose-400 focus:ring-rose-200'
                    : 'border-slate-200 focus:border-teal-600 focus:ring-teal-100'
                }`}
              />
              {errors.doctorName && (
                <p role="alert" className="text-xs text-rose-600 mt-1">
                  {errors.doctorName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="rx-date"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Prescription date
              </label>
              <input
                id="rx-date"
                type="date"
                value={prescriptionDate}
                onChange={(e) => {
                  setPrescriptionDate(e.target.value);
                  if (errors.prescriptionDate) {
                    setErrors((prev) => ({ ...prev, prescriptionDate: undefined }));
                  }
                }}
                aria-invalid={Boolean(errors.prescriptionDate)}
                className={`w-full min-h-[44px] px-3.5 py-2 rounded-xl border text-sm text-slate-900 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 ${
                  errors.prescriptionDate
                    ? 'border-rose-400 focus:ring-rose-200'
                    : 'border-slate-200 focus:border-teal-600 focus:ring-teal-100'
                }`}
              />
              {errors.prescriptionDate && (
                <p role="alert" className="text-xs text-rose-600 mt-1">
                  {errors.prescriptionDate}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="rx-clinic"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Hospital or clinic name <span className="text-slate-400 font-normal">(optional)</span>
            </label>
            <input
              id="rx-clinic"
              type="text"
              value={clinicName}
              onChange={(e) => setClinicName(e.target.value)}
              placeholder="e.g. Harbor Primary Clinic"
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:border-teal-600 focus:ring-teal-100"
            />
          </div>

          <div>
            <label
              htmlFor="rx-file"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Upload prescription image or PDF
            </label>
            <label
              htmlFor="rx-file"
              className={`flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-5 text-center cursor-pointer transition-colors ${
                errors.file
                  ? 'border-rose-400 bg-rose-50/40'
                  : selectedFile
                  ? 'border-teal-500 bg-teal-50/40'
                  : 'border-slate-200 bg-slate-50/60 hover:border-teal-500 hover:bg-sky-50/40'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-teal-700 flex items-center justify-center">
                {detectedPreviewType === 'PDF' ? (
                  <FileText className="w-5 h-5" aria-hidden="true" />
                ) : detectedPreviewType === 'Image' ? (
                  <ImageIcon className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Upload className="w-5 h-5" aria-hidden="true" />
                )}
              </div>
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-slate-800">
                  {selectedFile ? selectedFile.name : 'Choose from gallery or files'}
                </p>
                <p className="text-xs text-slate-500">
                  {selectedFile
                    ? `${detectedPreviewType || 'File'} selected · Tap to replace`
                    : 'Supports JPG, PNG, WEBP images or PDF documents'}
                </p>
              </div>
              <input
                id="rx-file"
                type="file"
                accept="image/*,.pdf,application/pdf"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
            {errors.file && (
              <p role="alert" className="text-xs text-rose-600 mt-1.5">
                {errors.file}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="rx-notes"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Notes <span className="text-slate-400 font-normal">(optional)</span>
            </label>
            <textarea
              id="rx-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Pharmacy instructions or follow-up reminder..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:border-teal-600 focus:ring-teal-100"
            />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={resetAndClose}
              className="flex-1 min-h-[46px] rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium text-sm transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 min-h-[46px] rounded-xl bg-teal-700 hover:bg-teal-800 disabled:opacity-60 text-white font-semibold text-sm transition-colors"
            >
              {isSubmitting ? 'Saving...' : 'Save Prescription'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
