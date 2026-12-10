import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countTakenMedicines,
  createBookedAppointment,
  extractDisplayNameFromEmail,
  getSampleAssistantReply,
  toggleMedicineTaken,
  validateLoginForm,
  validateRegistrationForm,
} from './authValidation';
import type { Doctor, MedicineReminder } from '../types/healthcare';

test('validateLoginForm rejects empty and malformed inputs', () => {
  const emptyResult = validateLoginForm({ email: '', password: '' });
  assert.equal(emptyResult.isValid, false);
  assert.equal(emptyResult.errors.email, 'Email address is required.');
  assert.equal(emptyResult.errors.password, 'Password is required.');

  const invalidResult = validateLoginForm({
    email: 'not-an-email',
    password: '123',
  });
  assert.equal(invalidResult.isValid, false);
  assert.equal(invalidResult.errors.email, 'Enter a valid email address.');
  assert.equal(
    invalidResult.errors.password,
    'Password must be at least 6 characters.'
  );

  const validResult = validateLoginForm({
    email: 'maya.lin@example.com',
    password: 'carepassword',
  });
  assert.equal(validResult.isValid, true);
  assert.deepEqual(validResult.errors, {});
});

test('validateRegistrationForm checks full name, email, password length, and matching confirmation', () => {
  const mismatchResult = validateRegistrationForm({
    fullName: 'Alex Rivera',
    email: 'alex@example.com',
    password: 'password123',
    confirmPassword: 'password999',
  });
  assert.equal(mismatchResult.isValid, false);
  assert.equal(mismatchResult.errors.confirmPassword, 'Passwords do not match.');

  const shortNameResult = validateRegistrationForm({
    fullName: 'A',
    email: 'alex@example.com',
    password: 'short',
    confirmPassword: 'short',
  });
  assert.equal(shortNameResult.isValid, false);
  assert.equal(
    shortNameResult.errors.fullName,
    'Full name must be at least 2 characters.'
  );
  assert.equal(
    shortNameResult.errors.password,
    'Use at least 8 characters for your password.'
  );

  const validResult = validateRegistrationForm({
    fullName: 'Alex Rivera',
    email: 'alex@example.com',
    password: 'strongpassword',
    confirmPassword: 'strongpassword',
  });
  assert.equal(validResult.isValid, true);
  assert.deepEqual(validResult.errors, {});
});

test('extractDisplayNameFromEmail formats clean patient name', () => {
  assert.equal(extractDisplayNameFromEmail('maya.lin@example.com'), 'Maya Lin');
  assert.equal(extractDisplayNameFromEmail('alex_rivera@care.org'), 'Alex Rivera');
  assert.equal(extractDisplayNameFromEmail('sam@care.org'), 'Sam');
});

test('toggleMedicineTaken and countTakenMedicines update state accurately', () => {
  const initial: MedicineReminder[] = [
    {
      id: 'm1',
      name: 'Vitamin D3',
      dosage: '1000 IU',
      scheduleTime: '08:00 AM',
      instructions: 'With breakfast',
      taken: true,
    },
    {
      id: 'm2',
      name: 'Omega-3',
      dosage: '500 mg',
      scheduleTime: '01:00 PM',
      instructions: 'With lunch',
      taken: false,
    },
  ];

  assert.deepEqual(countTakenMedicines(initial), { taken: 1, total: 2 });

  const toggled = toggleMedicineTaken(initial, 'm2');
  assert.equal(toggled[1].taken, true);
  assert.deepEqual(countTakenMedicines(toggled), { taken: 2, total: 2 });
});

test('createBookedAppointment creates confirmed appointment from doctor record', () => {
  const doctor: Doctor = {
    id: 'doc-1',
    name: 'Dr. Sarah Jenkins',
    specialty: 'Cardiology',
    clinic: 'Cedars Heart Center',
    experienceYears: 12,
    rating: '4.9',
    nextAvailable: 'Today, 2:30 PM',
    slots: ['2:30 PM', '4:00 PM'],
    portraitUrl: '/src/assets/images/doctor_cardiology_elena_1796475220380.jpg',
    bio: 'Board-certified preventive cardiologist.',
  };

  const apt = createBookedAppointment({
    doctor,
    dateLabel: 'Tomorrow, Dec 6',
    timeSlot: '2:30 PM',
    visitType: 'Video Visit',
  });

  assert.equal(apt.doctorId, 'doc-1');
  assert.equal(apt.doctorName, 'Dr. Sarah Jenkins');
  assert.equal(apt.visitType, 'Video Visit');
  assert.equal(apt.status, 'Confirmed');
});

test('getSampleAssistantReply returns contextual guidance', () => {
  const reply = getSampleAssistantReply('What is my heart rate?');
  assert.match(reply, /72 bpm/);
  const defaultReply = getSampleAssistantReply('Hello');
  assert.match(defaultReply, /health records/i);
});
