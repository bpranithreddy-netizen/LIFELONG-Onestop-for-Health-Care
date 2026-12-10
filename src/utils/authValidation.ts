import type { Appointment, Doctor, MedicineReminder } from '../types/healthcare';

export interface LoginFormValues {
  email: string;
  password: string;
}

export interface RegistrationFormValues {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface ValidationResult<T extends string> {
  isValid: boolean;
  errors: Partial<Record<T, string>>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email: string): string | undefined {
  const trimmed = email.trim();
  if (!trimmed) {
    return 'Email address is required.';
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return 'Enter a valid email address.';
  }
  return undefined;
}

export function validateLoginForm(
  values: LoginFormValues
): ValidationResult<'email' | 'password'> {
  const errors: Partial<Record<'email' | 'password', string>> = {};

  const emailError = validateEmail(values.email);
  if (emailError) {
    errors.email = emailError;
  }

  if (!values.password) {
    errors.password = 'Password is required.';
  } else if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateRegistrationForm(
  values: RegistrationFormValues
): ValidationResult<'fullName' | 'email' | 'password' | 'confirmPassword'> {
  const errors: Partial<
    Record<'fullName' | 'email' | 'password' | 'confirmPassword', string>
  > = {};

  const trimmedName = values.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'Full name is required.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  const emailError = validateEmail(values.email);
  if (emailError) {
    errors.email = emailError;
  }

  if (!values.password) {
    errors.password = 'Password is required.';
  } else if (values.password.length < 8) {
    errors.password = 'Use at least 8 characters for your password.';
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function extractDisplayNameFromEmail(email: string): string {
  const localPart = email.split('@')[0]?.trim() || '';
  if (!localPart) {
    return 'Alex Morgan';
  }
  const tokens = localPart
    .split(/[._-]+/)
    .filter(Boolean)
    .slice(0, 2);

  if (tokens.length === 0) {
    return 'Alex Morgan';
  }

  return tokens
    .map((token) => token.charAt(0).toUpperCase() + token.slice(1).toLowerCase())
    .join(' ');
}

export function toggleMedicineTaken(
  reminders: MedicineReminder[],
  reminderId: string
): MedicineReminder[] {
  return reminders.map((item) =>
    item.id === reminderId ? { ...item, taken: !item.taken } : item
  );
}

export function countTakenMedicines(reminders: MedicineReminder[]): {
  taken: number;
  total: number;
} {
  const taken = reminders.filter((item) => item.taken).length;
  return { taken, total: reminders.length };
}

export function createBookedAppointment(params: {
  doctor: Doctor;
  dateLabel: string;
  timeSlot: string;
  visitType: 'In-Person' | 'Video Visit';
}): Appointment {
  return {
    id: `apt-${Date.now()}`,
    doctorId: params.doctor.id,
    doctorName: params.doctor.name,
    specialty: params.doctor.specialty,
    clinic: params.doctor.clinic,
    dateLabel: params.dateLabel,
    timeSlot: params.timeSlot,
    visitType: params.visitType,
    status: 'Confirmed',
  };
}

export function getSampleAssistantReply(prompt: string): string {
  const normalized = prompt.toLowerCase();

  if (normalized.includes('headache') || normalized.includes('migraine')) {
    return 'For mild tension headaches, try resting in a quiet room, drinking a glass of water, and checking if screen glare or missed meals contributed. Seek medical attention promptly if a headache is sudden and severe, or paired with fever or vision changes.';
  }
  if (normalized.includes('sleep') || normalized.includes('tired') || normalized.includes('fatigue')) {
    return 'Your sample sleep recovery trend looks steady, though consistent bedtimes help most. Aim for 7 to 8 hours of rest, limit caffeine after 2 PM, and mention ongoing daytime fatigue at your next primary care check-in.';
  }
  if (normalized.includes('heart') || normalized.includes('pressure') || normalized.includes('bpm')) {
    return 'Your sample resting heart rate (72 bpm) and blood pressure (118/76 mmHg) sit within typical adult resting ranges. Take readings seated after 5 minutes of quiet rest, and share any recurring dizziness or chest discomfort with Dr. Sarah Jenkins.';
  }
  if (normalized.includes('medicine') || normalized.includes('dose') || normalized.includes('pill')) {
    return 'You can check off daily doses directly in Medicine Reminders. Take fat-soluble supplements like Vitamin D3 with a meal, and consult a pharmacist before doubling up if a scheduled dose was missed.';
  }

  return 'I can help summarize your sample health records, review daily medicine reminders, or prepare questions for your upcoming doctor visit. For urgent symptoms such as chest pain or trouble breathing, please contact emergency services right away.';
}
