import test from 'node:test';
import assert from 'node:assert/strict';
import {
  detectDocumentType,
  extractUniqueDoctors,
  filterPrescriptions,
  formatIsoDate,
  sortPrescriptionsNewestFirst,
  validatePrescriptionUpload,
} from './prescriptionUtils';
import type { Prescription } from '../types/healthcare';

const SAMPLE_ITEMS: Prescription[] = [
  {
    id: 'rx-1',
    title: 'Cardiology Consultation Rx',
    doctorName: 'Dr. Sarah Jenkins',
    clinicName: 'Cedars Heart Center',
    prescriptionDate: '2026-11-10',
    uploadedAt: '2026-11-11',
    documentType: 'PDF',
    fileName: 'cardiology-rx-nov10.pdf',
    fileUrl: 'data:text/plain,sample',
  },
  {
    id: 'rx-2',
    title: 'Annual Wellness Visit Rx',
    doctorName: 'Dr. David Evans',
    clinicName: 'Harbor Primary Clinic',
    prescriptionDate: '2026-11-28',
    uploadedAt: '2026-11-28',
    documentType: 'Image',
    fileName: 'wellness-rx-scan.png',
    fileUrl: 'data:text/plain,sample',
  },
  {
    id: 'rx-3',
    title: 'Dermatology Follow-Up Rx',
    doctorName: 'Dr. Amara Sharma',
    clinicName: 'Clearview Skin Institute',
    prescriptionDate: '2026-10-15',
    uploadedAt: '2026-10-16',
    documentType: 'Image',
    fileName: 'derm-rx-oct15.jpg',
    fileUrl: 'data:text/plain,sample',
  },
];

test('detectDocumentType distinguishes PDF, images, and unsupported files', () => {
  assert.equal(detectDocumentType('scan.pdf', 'application/pdf'), 'PDF');
  assert.equal(detectDocumentType('photo.jpg', 'image/jpeg'), 'Image');
  assert.equal(detectDocumentType('scan.PNG', ''), 'Image');
  assert.equal(detectDocumentType('notes.txt', 'text/plain'), null);
});

test('validatePrescriptionUpload enforces required fields and supported file types', () => {
  const empty = validatePrescriptionUpload({
    title: '',
    doctorName: '',
    prescriptionDate: '',
    fileName: '',
  });
  assert.equal(empty.isValid, false);
  assert.equal(empty.errors.title, 'Prescription title is required.');
  assert.equal(empty.errors.doctorName, "Doctor's name is required.");
  assert.equal(empty.errors.prescriptionDate, 'Prescription date is required.');
  assert.equal(empty.errors.file, 'Please upload a prescription image or PDF.');

  const badFile = validatePrescriptionUpload({
    title: 'Checkup Rx',
    doctorName: 'Dr. David Evans',
    prescriptionDate: '2026-12-01',
    fileName: 'archive.zip',
    fileMimeType: 'application/zip',
  });
  assert.equal(badFile.isValid, false);
  assert.match(badFile.errors.file || '', /supported/);

  const valid = validatePrescriptionUpload({
    title: 'Checkup Rx',
    doctorName: 'Dr. David Evans',
    prescriptionDate: '2026-12-01',
    fileName: 'rx-copy.pdf',
    fileMimeType: 'application/pdf',
  });
  assert.equal(valid.isValid, true);
});

test('sortPrescriptionsNewestFirst orders by prescriptionDate descending', () => {
  const sorted = sortPrescriptionsNewestFirst(SAMPLE_ITEMS);
  assert.deepEqual(
    sorted.map((item) => item.id),
    ['rx-2', 'rx-1', 'rx-3']
  );
});

test('filterPrescriptions filters by query, doctor, and date while keeping newest first', () => {
  const byDoctor = filterPrescriptions(SAMPLE_ITEMS, '', 'Dr. Sarah Jenkins', '');
  assert.deepEqual(
    byDoctor.map((i) => i.id),
    ['rx-1']
  );

  const byDate = filterPrescriptions(SAMPLE_ITEMS, '', 'ALL', '2026-11-28');
  assert.deepEqual(
    byDate.map((i) => i.id),
    ['rx-2']
  );

  const byQuery = filterPrescriptions(SAMPLE_ITEMS, 'clearview', 'ALL', '');
  assert.deepEqual(
    byQuery.map((i) => i.id),
    ['rx-3']
  );
});

test('extractUniqueDoctors returns sorted unique doctor names', () => {
  assert.deepEqual(extractUniqueDoctors(SAMPLE_ITEMS), [
    'Dr. Amara Sharma',
    'Dr. David Evans',
    'Dr. Sarah Jenkins',
  ]);
});

test('formatIsoDate formats YYYY-MM-DD cleanly', () => {
  assert.equal(formatIsoDate('2026-11-28'), 'Nov 28, 2026');
});
