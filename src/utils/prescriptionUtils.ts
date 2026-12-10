import type { Prescription, PrescriptionDocumentType } from '../types/healthcare';

export interface PrescriptionUploadInput {
  title: string;
  doctorName: string;
  clinicName?: string;
  prescriptionDate: string;
  fileName: string;
  fileMimeType?: string;
  notes?: string;
}

export interface PrescriptionValidationResult {
  isValid: boolean;
  errors: Partial<
    Record<'title' | 'doctorName' | 'prescriptionDate' | 'file', string>
  >;
}

export function detectDocumentType(
  fileName: string,
  mimeType = ''
): PrescriptionDocumentType | null {
  const lowerName = fileName.toLowerCase().trim();
  const lowerMime = mimeType.toLowerCase().trim();

  if (lowerMime === 'application/pdf' || lowerName.endsWith('.pdf')) {
    return 'PDF';
  }

  if (
    lowerMime.startsWith('image/') ||
    /\.(png|jpe?g|webp|gif|heic|bmp)$/.test(lowerName)
  ) {
    return 'Image';
  }

  return null;
}

export function validatePrescriptionUpload(
  input: PrescriptionUploadInput
): PrescriptionValidationResult {
  const errors: PrescriptionValidationResult['errors'] = {};

  if (!input.title.trim()) {
    errors.title = 'Prescription title is required.';
  }

  if (!input.doctorName.trim()) {
    errors.doctorName = "Doctor's name is required.";
  }

  if (!input.prescriptionDate.trim()) {
    errors.prescriptionDate = 'Prescription date is required.';
  }

  if (!input.fileName.trim()) {
    errors.file = 'Please upload a prescription image or PDF.';
  } else if (!detectDocumentType(input.fileName, input.fileMimeType)) {
    errors.file = 'Only image files (JPG, PNG, WEBP) or PDF documents are supported.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function sortPrescriptionsNewestFirst(
  items: Prescription[]
): Prescription[] {
  return [...items].sort((a, b) => {
    const dateCompare = b.prescriptionDate.localeCompare(a.prescriptionDate);
    if (dateCompare !== 0) return dateCompare;
    return b.uploadedAt.localeCompare(a.uploadedAt);
  });
}

export function filterPrescriptions(
  items: Prescription[],
  searchQuery: string,
  doctorFilter: string,
  dateFilter: string
): Prescription[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return sortPrescriptionsNewestFirst(items).filter((item) => {
    if (doctorFilter && doctorFilter !== 'ALL' && item.doctorName !== doctorFilter) {
      return false;
    }

    if (dateFilter && item.prescriptionDate !== dateFilter) {
      return false;
    }

    if (normalizedQuery) {
      const haystack = [
        item.title,
        item.doctorName,
        item.clinicName || '',
        item.notes || '',
        item.fileName,
      ]
        .join(' ')
        .toLowerCase();

      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });
}

export function extractUniqueDoctors(items: Prescription[]): string[] {
  const set = new Set<string>();
  for (const item of items) {
    if (item.doctorName.trim()) {
      set.add(item.doctorName.trim());
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

export function formatIsoDate(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return isoDate;
  }
  const [year, month, day] = parts;
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
