// Simulated Backend REST Service with localStorage persistence
// Works out-of-the-box on a single URL without requiring an external database server.

import { SAMPLE_REPORTS } from '../data/mockData';

const BOOKINGS_KEY = 'teztecch_healthcare_bookings_v1';
const NEWSLETTER_KEY = 'teztecch_healthcare_newsletter_v1';

const SEED_BOOKINGS = [
  {
    id: 'TZ-APT-8421',
    patientName: 'Demo Patient',
    phone: '9876543210',
    email: 'patient@teztecch.com',
    hospital: 'Teztecch Memorial Super-Speciality Hospital, Nagpur',
    speciality: 'Cardiac Sciences',
    doctor: 'Dr. Ashutosh Deshmukh',
    date: '2026-12-10',
    slot: '10:00 AM',
    type: 'In-Person Consultation',
    status: 'Confirmed',
    createdAt: '2026-12-01T10:00:00.000Z',
  },
];

export function getBookings() {
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY);
    if (!raw) {
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(SEED_BOOKINGS));
      return SEED_BOOKINGS;
    }
    return JSON.parse(raw);
  } catch {
    return SEED_BOOKINGS;
  }
}

export function createBooking(payload) {
  const current = getBookings();
  const newBooking = {
    id: `TZ-APT-${Math.floor(1000 + Math.random() * 9000)}`,
    ...payload,
    status: 'Confirmed',
    createdAt: new Date().toISOString(),
  };
  const updated = [newBooking, ...current];
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updated));
  return newBooking;
}

export function cancelBooking(bookingId) {
  const current = getBookings();
  const updated = current.map((item) =>
    item.id === bookingId ? { ...item, status: 'Cancelled' } : item
  );
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updated));
  return updated;
}

export function lookupReports(query) {
  if (!query || !query.trim()) return SAMPLE_REPORTS;
  const q = query.trim().toLowerCase();
  return SAMPLE_REPORTS.filter(
    (r) =>
      r.uhid.toLowerCase().includes(q) ||
      r.patientName.toLowerCase().includes(q) ||
      r.id.toLowerCase().includes(q)
  );
}

export function subscribeNewsletter(email) {
  try {
    const list = JSON.parse(localStorage.getItem(NEWSLETTER_KEY) || '[]');
    if (!list.includes(email)) {
      list.push(email);
      localStorage.setItem(NEWSLETTER_KEY, JSON.stringify(list));
    }
    return true;
  } catch {
    return false;
  }
}
