import type { Prescription } from '../types/healthcare';

/**
 * Storage abstraction designed so LIFELONG can later swap this local adapter
 * for a cloud-backed database + object storage (e.g., Cloud Storage / Firestore).
 */
export interface PrescriptionRepository {
  list(): Prescription[];
  upload(item: Prescription): Prescription[];
  remove(id: string): Prescription[];
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildSampleScanPreviewUrl(params: {
  title: string;
  doctorName: string;
  clinicName: string;
  dateLabel: string;
  docType: 'Image' | 'PDF';
}): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="480" viewBox="0 0 720 480">
  <rect width="720" height="480" rx="24" fill="#F8FAFC"/>
  <rect x="36" y="28" width="648" height="424" rx="18" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
  <rect x="36" y="28" width="648" height="72" rx="18" fill="#F0FDFA"/>
  <rect x="36" y="82" width="648" height="18" fill="#F0FDFA"/>
  <text x="64" y="64" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#0F766E">UPLOADED CLINIC DOCUMENT (${escapeXml(params.docType)})</text>
  <text x="64" y="86" font-family="system-ui, sans-serif" font-size="12" fill="#475569">${escapeXml(params.clinicName)}</text>
  <text x="64" y="142" font-family="system-ui, sans-serif" font-size="22" font-weight="700" fill="#0F172A">${escapeXml(params.title)}</text>
  <text x="64" y="172" font-family="system-ui, sans-serif" font-size="14" fill="#334155">Issued by: ${escapeXml(params.doctorName)}</text>
  <text x="64" y="196" font-family="system-ui, sans-serif" font-size="14" fill="#475569">Prescription Date: ${escapeXml(params.dateLabel)}</text>
  <line x1="64" y1="224" x2="656" y2="224" stroke="#E2E8F0" stroke-width="2"/>
  <rect x="64" y="248" width="420" height="14" rx="7" fill="#E2E8F0"/>
  <rect x="64" y="276" width="520" height="14" rx="7" fill="#F1F5F9"/>
  <rect x="64" y="304" width="380" height="14" rx="7" fill="#E2E8F0"/>
  <rect x="64" y="332" width="460" height="14" rx="7" fill="#F1F5F9"/>
  <rect x="64" y="376" width="230" height="44" rx="12" fill="#E0F2FE"/>
  <text x="80" y="403" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#0369A1">Verified Physician Record Copy</text>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const INITIAL_PRESCRIPTIONS: Prescription[] = [
  {
    id: 'rx-sample-1',
    title: 'Annual Wellness Visit Prescription',
    doctorName: 'Dr. David Evans',
    clinicName: 'Harbor Primary Clinic',
    prescriptionDate: '2026-11-28',
    uploadedAt: '2026-11-29',
    documentType: 'Image',
    fileName: 'harbor-wellness-rx-nov28.png',
    fileUrl: buildSampleScanPreviewUrl({
      title: 'Annual Wellness Visit Prescription',
      doctorName: 'Dr. David Evans',
      clinicName: 'Harbor Primary Clinic',
      dateLabel: 'Nov 28, 2026',
      docType: 'Image',
    }),
    notes: 'Uploaded paper prescription issued after annual preventive visit.',
    storageKey: 'prescriptions/local/rx-sample-1',
  },
  {
    id: 'rx-sample-2',
    title: 'Cardiology Follow-Up Prescription',
    doctorName: 'Dr. Sarah Jenkins',
    clinicName: 'Cedars Heart Center',
    prescriptionDate: '2026-11-12',
    uploadedAt: '2026-11-12',
    documentType: 'PDF',
    fileName: 'cedars-cardiology-rx-nov12.pdf',
    fileUrl: buildSampleScanPreviewUrl({
      title: 'Cardiology Follow-Up Prescription',
      doctorName: 'Dr. Sarah Jenkins',
      clinicName: 'Cedars Heart Center',
      dateLabel: 'Nov 12, 2026',
      docType: 'PDF',
    }),
    notes: 'Digital clinic PDF issued following blood pressure checkup.',
    storageKey: 'prescriptions/local/rx-sample-2',
  },
];

export class LocalPrescriptionStorage implements PrescriptionRepository {
  private items: Prescription[];

  constructor(initialItems: Prescription[] = INITIAL_PRESCRIPTIONS) {
    this.items = [...initialItems];
  }

  list(): Prescription[] {
    return [...this.items];
  }

  upload(item: Prescription): Prescription[] {
    this.items = [item, ...this.items];
    return this.list();
  }

  remove(id: string): Prescription[] {
    this.items = this.items.filter((item) => item.id !== id);
    return this.list();
  }
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read uploaded file.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read uploaded file.'));
    reader.readAsDataURL(file);
  });
}
