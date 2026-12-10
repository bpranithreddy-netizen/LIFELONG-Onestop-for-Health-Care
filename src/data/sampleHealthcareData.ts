import type {
  Appointment,
  AssistantMessage,
  Doctor,
  HealthRecord,
  MedicineReminder,
  UserProfile,
  VitalMetric,
} from '../types/healthcare';

export const DEFAULT_USER_PROFILE: UserProfile = {
  name: 'Maya Lin',
  email: 'maya.lin@lifelong.health',
  memberId: 'LL-84920',
  bloodType: 'O+',
  allergies: 'Penicillin (mild)',
  emergencyContact: 'Jordan Lin · (555) 234-8910',
};

export const SAMPLE_DOCTORS: Doctor[] = [
  {
    id: 'doc-jenkins',
    name: 'Dr. Sarah Jenkins',
    specialty: 'Cardiology',
    clinic: 'Cedars Heart Center',
    experienceYears: 12,
    rating: '4.9',
    nextAvailable: 'Today, 2:30 PM',
    slots: ['2:30 PM', '3:45 PM', '5:00 PM'],
    portraitUrl: '/src/assets/images/doctor_cardiology_elena_1796475220380.jpg',
    bio: 'Preventive cardiology specialist focused on blood pressure management, ECG screening, and heart wellness.',
  },
  {
    id: 'doc-evans',
    name: 'Dr. David Evans',
    specialty: 'General Care',
    clinic: 'Harbor Primary Clinic',
    experienceYears: 14,
    rating: '4.8',
    nextAvailable: 'Today, 4:15 PM',
    slots: ['4:15 PM', '5:30 PM', '9:30 AM'],
    portraitUrl: '/src/assets/images/doctor_general_marcus_1796475221792.jpg',
    bio: 'Family physician supporting annual physicals, lab reviews, chronic care coordination, and acute visits.',
  },
  {
    id: 'doc-sharma',
    name: 'Dr. Amara Sharma',
    specialty: 'Dermatology',
    clinic: 'Clearview Skin Institute',
    experienceYears: 9,
    rating: '4.9',
    nextAvailable: 'Tomorrow, 10:00 AM',
    slots: ['10:00 AM', '11:30 AM', '2:00 PM'],
    portraitUrl: '/src/assets/images/doctor_dermatology_priya_1796475222149.jpg',
    bio: 'Board-certified dermatologist specializing in skin screenings, eczema care, and targeted dermatology.',
  },
  {
    id: 'doc-carter',
    name: 'Dr. Benjamin Carter',
    specialty: 'Pediatrics',
    clinic: 'Oakwood Family Pediatrics',
    experienceYears: 11,
    rating: '5.0',
    nextAvailable: 'Tomorrow, 1:15 PM',
    slots: ['1:15 PM', '2:45 PM', '4:30 PM'],
    portraitUrl: '/src/assets/images/doctor_pediatrics_david_1796475221307.jpg',
    bio: 'Pediatric care physician dedicated to childhood wellness checkups, immunizations, and family guidance.',
  },
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-initial-1',
    doctorId: 'doc-jenkins',
    doctorName: 'Dr. Sarah Jenkins',
    specialty: 'Cardiology',
    clinic: 'Cedars Heart Center',
    dateLabel: 'Mon, Dec 8',
    timeSlot: '10:30 AM',
    visitType: 'In-Person',
    status: 'Confirmed',
  },
];

export const SAMPLE_HEALTH_RECORDS: HealthRecord[] = [
  {
    id: 'rec-1',
    title: 'Comprehensive Metabolic & Lipid Panel',
    category: 'Lab Report',
    date: 'Nov 28, 2026',
    provider: 'Harbor Clinical Labs',
    summary: 'Total cholesterol 174 mg/dL, fasting glucose 89 mg/dL. All core markers within normal reference intervals.',
    metricHighlight: '174 mg/dL LDL/Total',
  },
  {
    id: 'rec-2',
    title: 'Annual Preventive Wellness Visit',
    category: 'Visit Summary',
    date: 'Nov 14, 2026',
    provider: 'Dr. David Evans',
    summary: 'Routine physical exam completed. Continue daily Vitamin D3 and moderate aerobic exercise 150 min/week.',
  },
  {
    id: 'rec-3',
    title: 'Seasonal Influenza Vaccination',
    category: 'Immunization',
    date: 'Oct 19, 2026',
    provider: 'LIFELONG Pharmacy Clinic',
    summary: 'Quadrivalent seasonal flu vaccine administered (left deltoid). Next booster due Autumn 2027.',
  },
  {
    id: 'rec-4',
    title: 'Vitamin D3 1000 IU Supplement Plan',
    category: 'Prescription',
    date: 'Oct 04, 2026',
    provider: 'Dr. David Evans',
    summary: 'Take one softgel daily with morning meal. 90-day supply active with 2 refills remaining.',
  },
];

export const SAMPLE_VITALS: VitalMetric[] = [
  {
    id: 'vit-hr',
    label: 'Heart Rate',
    value: '72',
    unit: 'bpm',
    rangeLabel: 'Resting range 60–100',
    updatedAt: 'Sample sync · 10 min ago',
    deviceName: 'Pulse Band S4',
    trend: 'Steady',
  },
  {
    id: 'vit-bp',
    label: 'Blood Pressure',
    value: '118/76',
    unit: 'mmHg',
    rangeLabel: 'Optimal < 120/80',
    updatedAt: 'Sample sync · Today 08:15 AM',
    deviceName: 'Smart Cuff M2',
    trend: 'Normal',
  },
  {
    id: 'vit-spo2',
    label: 'Blood Oxygen',
    value: '98',
    unit: '%',
    rangeLabel: 'Normal 95–100%',
    updatedAt: 'Sample sync · 10 min ago',
    deviceName: 'Pulse Band S4',
    trend: 'Optimal',
  },
  {
    id: 'vit-temp',
    label: 'Body Temp',
    value: '98.4',
    unit: '°F',
    rangeLabel: 'Baseline 97.8–99.1',
    updatedAt: 'Sample sync · Today 07:30 AM',
    deviceName: 'ThermoPatch Lite',
    trend: 'Normal',
  },
];

export const INITIAL_MEDICINE_REMINDERS: MedicineReminder[] = [
  {
    id: 'med-1',
    name: 'Vitamin D3',
    dosage: '1000 IU',
    scheduleTime: '08:00 AM',
    instructions: '1 capsule with breakfast',
    taken: true,
  },
  {
    id: 'med-2',
    name: 'Omega-3 Fish Oil',
    dosage: '500 mg',
    scheduleTime: '01:00 PM',
    instructions: '1 softgel with lunch',
    taken: false,
  },
  {
    id: 'med-3',
    name: 'Magnesium Glycinate',
    dosage: '200 mg',
    scheduleTime: '09:00 PM',
    instructions: '1 tablet before sleep',
    taken: false,
  },
];

export const INITIAL_ASSISTANT_MESSAGES: AssistantMessage[] = [
  {
    id: 'msg-1',
    sender: 'assistant',
    text: 'Hello! I am your LIFELONG Health Assistant. Ask about your sample vitals, medication timing, sleep habits, or common symptoms.',
    timestamp: 'Just now',
  },
];

export const SAMPLE_ASSISTANT_PROMPTS: string[] = [
  'What is my heart rate?',
  'Tips for mild headache',
  'Improve sleep quality',
  'Medicine reminder tips',
];
