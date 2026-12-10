export type AuthScreen = 'login' | 'register';

export type AppTab = 'home' | 'doctors' | 'health' | 'profile';

export type HealthSection =
  | 'records'
  | 'prescriptions'
  | 'vitals'
  | 'medicines'
  | 'assistant';

export type PrescriptionDocumentType = 'Image' | 'PDF';

export interface Prescription {
  id: string;
  title: string;
  doctorName: string;
  clinicName?: string;
  prescriptionDate: string;
  uploadedAt: string;
  documentType: PrescriptionDocumentType;
  fileName: string;
  fileUrl: string;
  notes?: string;
  storageKey?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  memberId: string;
  bloodType: string;
  allergies: string;
  emergencyContact: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: 'Cardiology' | 'General Care' | 'Dermatology' | 'Pediatrics';
  clinic: string;
  experienceYears: number;
  rating: string;
  nextAvailable: string;
  slots: string[];
  portraitUrl: string;
  bio: string;
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  clinic: string;
  dateLabel: string;
  timeSlot: string;
  visitType: 'In-Person' | 'Video Visit';
  status: 'Confirmed' | 'Completed';
}

export interface HealthRecord {
  id: string;
  title: string;
  category: 'Lab Report' | 'Visit Summary' | 'Prescription' | 'Immunization';
  date: string;
  provider: string;
  summary: string;
  metricHighlight?: string;
}

export interface VitalMetric {
  id: string;
  label: string;
  value: string;
  unit: string;
  rangeLabel: string;
  updatedAt: string;
  deviceName: string;
  trend: string;
}

export interface MedicineReminder {
  id: string;
  name: string;
  dosage: string;
  scheduleTime: string;
  instructions: string;
  taken: boolean;
}

export interface AssistantMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
