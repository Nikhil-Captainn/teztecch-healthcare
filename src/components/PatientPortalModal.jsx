import React, { useMemo, useState } from 'react';
import {
  X,
  FileText,
  Calendar,
  Trash2,
  Download,
  Printer,
  HeartPulse,
  Activity,
  Pill,
  Receipt,
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Search,
  Copy,
  Check,
  PlusCircle,
  Building2,
  Stethoscope,
  CalendarPlus,
  Sparkles,
  AlertCircle,
  Users,
  PhoneCall,
  RefreshCw,
} from 'lucide-react';
import { lookupReports } from '../services/backendService';

const VITALS_STORAGE_KEY = 'teztecch_patient_vitals_v1';
const EXTRA_REPORTS_KEY = 'teztecch_extra_lab_reports_v1';
const INVOICES_STORAGE_KEY = 'teztecch_patient_invoices_v1';
const PROFILE_STORAGE_KEY = 'teztecch_patient_profile_v1';

const DEFAULT_VITALS = {
  bp: '118 / 78',
  heartRate: '72 bpm',
  sugar: '91 mg/dL',
  weight: '61 kg',
  spo2: '99%',
  updatedAt: 'Today, 09:15 AM',
};

const DEFAULT_PROFILE = {
  uhid: 'TZ-2026-101',
  abhaId: '91-4821-7740-2910',
  bloodGroup: 'O+',
  allergies: 'No Known Drug Allergies (NKDA)',
  tpaInsurer: 'Star Health Corporate TPA (Active)',
  policyNo: 'SH-NAG-8841209',
  emergencyContact: '+91 98220 44100 (Family Guardian)',
};

const REPORT_BIOMARKERS = {
  'REP-9041': [
    { param: 'Total Cholesterol', value: '172', unit: 'mg/dL', range: '< 200', flag: 'Normal' },
    { param: 'HDL (Good) Cholesterol', value: '52', unit: 'mg/dL', range: '> 40', flag: 'Normal' },
    { param: 'LDL Cholesterol', value: '98', unit: 'mg/dL', range: '< 100', flag: 'Normal' },
    { param: 'Triglycerides', value: '114', unit: 'mg/dL', range: '< 150', flag: 'Normal' },
    { param: '12-Lead Resting ECG', value: 'Sinus Rhythm', unit: '72 bpm', range: '60 – 100', flag: 'Normal' },
  ],
  'REP-9042': [
    { param: 'HbA1c (Glycated Hb)', value: '5.4', unit: '%', range: '4.0 – 5.6', flag: 'Normal' },
    { param: 'Fasting Blood Glucose', value: '91', unit: 'mg/dL', range: '70 – 100', flag: 'Normal' },
    { param: 'Estimated Avg Glucose', value: '108', unit: 'mg/dL', range: '< 117', flag: 'Normal' },
  ],
};

const PRESCRIPTIONS = [
  {
    id: 'RX-2026-412',
    date: 'Nov 25, 2026',
    doctor: 'Dr. Ashutosh Deshmukh',
    speciality: 'Cardiac Sciences',
    hospital: 'Teztecch Memorial Super-Speciality Hospital, Nagpur',
    diagnosis: 'Annual Preventive Cardiac & Lipid Wellness Review',
    medicines: [
      { name: 'Rosuvastatin 10 mg', timing: '0 - 0 - 1 (After Dinner)', duration: '30 Days' },
      { name: 'Omega-3 EPA/DHA 1000 mg', timing: '1 - 0 - 0 (After Breakfast)', duration: '30 Days' },
      { name: 'Vitamin D3 60,000 IU', timing: 'Once Weekly (Sunday Morning)', duration: '8 Weeks' },
    ],
    advice: 'Brisk walk 30 mins daily, low-sodium balanced diet, repeat lipid profile after 6 months.',
  },
  {
    id: 'RX-2026-389',
    date: 'Oct 14, 2026',
    doctor: 'Dr. Ananya Kulkarni',
    speciality: 'Orthopaedics & Joint Care',
    hospital: 'Teztecch Memorial Super-Speciality Hospital, Nagpur',
    diagnosis: 'Post-Activity Knee Strain & Ergonomic Conditioning',
    medicines: [
      { name: 'Calcium Citrate + Vitamin K2', timing: '0 - 1 - 0 (After Lunch)', duration: '30 Days' },
      { name: 'Diclofenac Topical Gel', timing: 'Apply Locally Twice Daily', duration: '7 Days' },
    ],
    advice: 'Quadriceps strengthening stretches 15 mins/day; avoid sudden high-impact kneeling.',
  },
];

const INITIAL_INVOICES = [
  {
    id: 'INV-TZ-2026-881',
    date: 'Nov 25, 2026',
    hospital: 'Teztecch Memorial, Nagpur',
    paymentMode: 'UPI / Cashless Verified',
    status: 'Paid',
    items: [
      { desc: 'Cardiology Specialist OPD Consultation', amount: 1000 },
      { desc: 'Complete Cardiac Profile & 12-Lead ECG (NABL)', amount: 1450 },
    ],
    discount: 0,
    total: 2450,
  },
  {
    id: 'INV-TZ-2026-882',
    date: 'Nov 25, 2026',
    hospital: 'Teztecch Memorial, Nagpur',
    paymentMode: 'Debit Card',
    status: 'Paid',
    items: [
      { desc: 'HbA1c & Fasting Blood Glucose Panel', amount: 650 },
      { desc: 'Home Sample Collection (Waived)', amount: 0 },
    ],
    discount: 0,
    total: 650,
  },
  {
    id: 'INV-TZ-2026-904',
    date: 'Dec 08, 2026',
    hospital: 'Teztecch Memorial, Nagpur',
    paymentMode: 'Online Pay Pending',
    status: 'Pending',
    items: [
      { desc: 'Orthopaedics Video Tele-Consultation', amount: 900 },
    ],
    discount: 100,
    total: 800,
  },
];

const FAMILY_MEMBERS = [
  { name: 'Primary Account Holder', relation: 'Self', uhid: 'TZ-2026-101', age: 'Active' },
  { name: 'Akshay Rathod', relation: 'Guardian / Family', uhid: 'TZ-2026-102', age: 'Linked' },
];

const RESCHEDULE_SLOTS = [
  '09:30 AM',
  '10:00 AM',
  '11:30 AM',
  '02:30 PM',
  '04:30 PM',
  '06:00 PM',
];

function safeReadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function openPrintableDocument(title, bodyHtml) {
  const fullHtml = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${title}</title>
  <style>
    body { font-family: Arial, sans-serif; color: #1e293b; padding: 32px; max-width: 760px; margin: 0 auto; }
    .hdr { border-bottom: 3px solid #009C95; padding-bottom: 14px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center; }
    .brand { font-size: 20px; font-weight: 800; color: #009C95; }
    .sub { font-size: 12px; color: #064E4B; }
    .box { background: #f3f5f5; border: 1px solid #dce6e5; border-radius: 8px; padding: 14px; margin-bottom: 16px; }
    table { width: 100%; border-collapse: collapse; margin-top: 12px; }
    th, td { border: 1px solid #cbd5e1; padding: 8px 10px; text-align: left; font-size: 13px; }
    th { background: #d9f3f0; color: #003b3a; }
    .foot { margin-top: 28px; font-size: 11px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 10px; }
  </style>
</head>
<body>
  <div class="hdr">
    <div>
      <div class="brand">TEZTECCH HEALTHCARE</div>
      <div class="sub">NABH &amp; JCI Accredited Multi-Speciality Network • Nagpur HQ</div>
    </div>
    <div style="text-align:right;font-size:12px;">
      <div>24x7 Helpline: 1066 / +91 712 274 0100</div>
      <div>care@teztecch.com</div>
    </div>
  </div>
  ${bodyHtml}
  <div class="foot">Computer-generated digital medical record from Teztecch Patient Portal. Printed on ${new Date().toLocaleString('en-IN')}.</div>
  <script>window.onload = function() { window.print(); };</script>
</body>
</html>`;

  const win = window.open('', '_blank', 'width=800,height=840');
  if (win) {
    win.document.open();
    win.document.write(fullHtml);
    win.document.close();
  } else {
    const blob = new Blob([fullHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.toLowerCase().replace(/\s+/g, '-')}.html`;
    a.click();
    URL.revokeObjectURL(url);
  }
}

export default function PatientPortalModal({
  isOpen,
  bookings = [],
  onCancelBooking,
  onRescheduleBooking,
  onOpenBooking,
  onClose,
}) {
  const [activeTab, setActiveTab] = useState('overview');

  // Appointments filters & inline reschedule
  const [bookingFilter, setBookingFilter] = useState('All');
  const [bookingSearch, setBookingSearch] = useState('');
  const [rescheduleId, setRescheduleId] = useState(null);
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [rescheduleSlot, setRescheduleSlot] = useState('10:00 AM');
  const [confirmCancelId, setConfirmCancelId] = useState(null);

  // Lab Reports state
  const [uhidQuery, setUhidQuery] = useState('TZ-2026-101');
  const [expandedReportId, setExpandedReportId] = useState('REP-9041');
  const [extraReports, setExtraReports] = useState(() =>
    safeReadStorage(EXTRA_REPORTS_KEY, [])
  );
  const [addReportOpen, setAddReportOpen] = useState(false);
  const [newReportForm, setNewReportForm] = useState({
    testName: '',
    hospital: 'Teztecch Memorial, Nagpur',
    summary: '',
    status: 'Normal',
  });

  // Vitals state
  const [vitals, setVitals] = useState(() =>
    safeReadStorage(VITALS_STORAGE_KEY, DEFAULT_VITALS)
  );
  const [editingVitals, setEditingVitals] = useState(false);
  const [vitalsDraft, setVitalsDraft] = useState(vitals);

  // Prescriptions refill tracker
  const [refilledIds, setRefilledIds] = useState([]);

  // Invoices state
  const [invoices, setInvoices] = useState(() =>
    safeReadStorage(INVOICES_STORAGE_KEY, INITIAL_INVOICES)
  );

  // Digital Health Card & Profile state
  const [profile, setProfile] = useState(() =>
    safeReadStorage(PROFILE_STORAGE_KEY, DEFAULT_PROFILE)
  );
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileDraft, setProfileDraft] = useState(profile);
  const [copiedUhid, setCopiedUhid] = useState(false);
  const [portalNotice, setPortalNotice] = useState('');

  const flashNotice = (msg) => {
    setPortalNotice(msg);
    setTimeout(() => setPortalNotice(''), 3200);
  };

  // Derive active patient name from latest booking if available
  const patientDisplayName = useMemo(() => {
    const latest = bookings.find(
      (b) => b.patientName && b.patientName !== 'Demo Patient'
    );
    return latest?.patientName || bookings[0]?.patientName || 'Demo Patient';
  }, [bookings]);

  const confirmedBookings = useMemo(
    () => bookings.filter((b) => b.status === 'Confirmed'),
    [bookings]
  );

  const nextAppointment = confirmedBookings[0] || null;

  const filteredBookings = useMemo(() => {
    const q = bookingSearch.trim().toLowerCase();
    return bookings.filter((b) => {
      const matchesStatus =
        bookingFilter === 'All' || b.status === bookingFilter;
      const matchesQuery =
        !q ||
        b.id.toLowerCase().includes(q) ||
        b.doctor.toLowerCase().includes(q) ||
        b.speciality.toLowerCase().includes(q) ||
        b.hospital.toLowerCase().includes(q) ||
        b.patientName.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [bookings, bookingFilter, bookingSearch]);

  const combinedReports = useMemo(() => {
    const base = lookupReports(uhidQuery);
    const q = uhidQuery.trim().toLowerCase();
    const matchedExtras = !q
      ? extraReports
      : extraReports.filter(
          (r) =>
            r.uhid.toLowerCase().includes(q) ||
            r.testName.toLowerCase().includes(q) ||
            r.id.toLowerCase().includes(q)
        );
    return [...matchedExtras, ...base];
  }, [uhidQuery, extraReports]);

  const pendingBillTotal = useMemo(
    () =>
      invoices
        .filter((inv) => inv.status === 'Pending')
        .reduce((sum, inv) => sum + inv.total, 0),
    [invoices]
  );

  // Guard clause strictly AFTER all React hooks
  if (!isOpen) return null;

  const handleSaveVitals = (e) => {
    e.preventDefault();
    const updated = {
      ...vitalsDraft,
      updatedAt: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setVitals(updated);
    localStorage.setItem(VITALS_STORAGE_KEY, JSON.stringify(updated));
    setEditingVitals(false);
    flashNotice('Personal health vitals updated.');
  };

  const handleConfirmReschedule = (bookingId) => {
    if (!rescheduleDate || !rescheduleSlot) return;
    if (typeof onRescheduleBooking === 'function') {
      onRescheduleBooking(bookingId, rescheduleDate, rescheduleSlot);
    }
    setRescheduleId(null);
    flashNotice(`Appointment ${bookingId} rescheduled to ${rescheduleDate} at ${rescheduleSlot}.`);
  };

  const handlePrintBookingSlip = (b) => {
    openPrintableDocument(
      `Appointment-${b.id}`,
      `
      <h2>Appointment Confirmation Slip</h2>
      <div class="box">
        <strong>Booking Reference:</strong> ${b.id} (${b.status})<br/>
        <strong>Patient Name:</strong> ${b.patientName}<br/>
        <strong>UHID:</strong> ${profile.uhid}
      </div>
      <table>
        <tr><th>Doctor</th><td>${b.doctor}</td></tr>
        <tr><th>Speciality</th><td>${b.speciality}</td></tr>
        <tr><th>Hospital Campus</th><td>${b.hospital}</td></tr>
        <tr><th>Date &amp; Slot</th><td>${b.date} at ${b.slot}</td></tr>
        <tr><th>Consultation Mode</th><td>${b.type}</td></tr>
      </table>
      `
    );
  };

  const handlePrintLabReport = (rep) => {
    const markers = REPORT_BIOMARKERS[rep.id] || [];
    const rowsHtml =
      markers.length > 0
        ? `<table>
            <thead><tr><th>Parameter</th><th>Observed Value</th><th>Reference Range</th><th>Status</th></tr></thead>
            <tbody>
              ${markers
                .map(
                  (m) =>
                    `<tr><td>${m.param}</td><td><strong>${m.value} ${m.unit}</strong></td><td>${m.range}</td><td>${m.flag}</td></tr>`
                )
                .join('')}
            </tbody>
          </table>`
        : '';

    openPrintableDocument(
      `Lab-Report-${rep.id}`,
      `
      <h2>NABL Accredited Diagnostic Report</h2>
      <div class="box">
        <strong>Report ID:</strong> ${rep.id} &nbsp;|&nbsp; <strong>UHID:</strong> ${rep.uhid}<br/>
        <strong>Patient:</strong> ${patientDisplayName} &nbsp;|&nbsp; <strong>Date:</strong> ${rep.date}<br/>
        <strong>Laboratory:</strong> ${rep.hospital}
      </div>
      <h3>${rep.testName} (${rep.status})</h3>
      <p>${rep.summary}</p>
      ${rowsHtml}
      `
    );
  };

  const handleAddExternalReport = (e) => {
    e.preventDefault();
    if (!newReportForm.testName.trim() || !newReportForm.summary.trim()) return;
    const created = {
      id: `REP-EXT-${Math.floor(100 + Math.random() * 900)}`,
      uhid: profile.uhid,
      patientName: patientDisplayName,
      testName: newReportForm.testName.trim(),
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      hospital: newReportForm.hospital.trim() || 'External NABL Lab',
      status: newReportForm.status,
      summary: newReportForm.summary.trim(),
    };
    const next = [created, ...extraReports];
    setExtraReports(next);
    localStorage.setItem(EXTRA_REPORTS_KEY, JSON.stringify(next));
    setAddReportOpen(false);
    setNewReportForm({
      testName: '',
      hospital: 'Teztecch Memorial, Nagpur',
      summary: '',
      status: 'Normal',
    });
    setExpandedReportId(created.id);
    flashNotice(`Report ${created.id} added to your digital records.`);
  };

  const handlePayInvoice = (invId) => {
    const updated = invoices.map((inv) =>
      inv.id === invId
        ? { ...inv, status: 'Paid', paymentMode: 'Paid via Online UPI' }
        : inv
    );
    setInvoices(updated);
    localStorage.setItem(INVOICES_STORAGE_KEY, JSON.stringify(updated));
    flashNotice(`Invoice ${invId} paid successfully!`);
  };

  const handlePrintInvoice = (inv) => {
    openPrintableDocument(
      `Invoice-${inv.id}`,
      `
      <h2>Hospital Tax Invoice / Receipt</h2>
      <div class="box">
        <strong>Invoice No:</strong> ${inv.id} &nbsp;|&nbsp; <strong>Status:</strong> ${inv.status}<br/>
        <strong>Patient:</strong> ${patientDisplayName} (UHID: ${profile.uhid})<br/>
        <strong>Facility:</strong> ${inv.hospital} &nbsp;|&nbsp; <strong>Date:</strong> ${inv.date}
      </div>
      <table>
        <thead><tr><th>Service Description</th><th style="text-align:right;">Amount (INR)</th></tr></thead>
        <tbody>
          ${inv.items
            .map(
              (it) =>
                `<tr><td>${it.desc}</td><td style="text-align:right;">₹${it.amount.toLocaleString('en-IN')}</td></tr>`
            )
            .join('')}
          ${
            inv.discount > 0
              ? `<tr><td>Wellness Member Discount</td><td style="text-align:right;">- ₹${inv.discount.toLocaleString('en-IN')}</td></tr>`
              : ''
          }
          <tr><th>Net Payable Total</th><th style="text-align:right;">₹${inv.total.toLocaleString('en-IN')}</th></tr>
        </tbody>
      </table>
      <p style="margin-top:12px;"><strong>Payment Mode:</strong> ${inv.paymentMode}</p>
      `
    );
  };

  const handleCopyUhid = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(profile.uhid).catch(() => {});
    }
    setCopiedUhid(true);
    setTimeout(() => setCopiedUhid(false), 2000);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setProfile(profileDraft);
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profileDraft));
    setEditingProfile(false);
    flashNotice('Patient health card & emergency contact updated.');
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-box modal-box-xl dept-page-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* PORTAL HERO HEADER */}
        <div className="portal-hero-banner">
          <button
            type="button"
            className="modal-close dept-close-btn"
            onClick={onClose}
            aria-label="Close Patient Portal"
          >
            <X size={18} />
          </button>

          <div className="portal-hero-top">
            <div className="portal-avatar-badge">
              {patientDisplayName
                .split(' ')
                .map((w) => w[0])
                .join('')
                .slice(0, 2)
                .toUpperCase()}
            </div>
            <div>
              <div className="dept-hero-top" style={{ marginBottom: 4 }}>
                <span className="dept-badge-yellow">UHID: {profile.uhid}</span>
                <span className="dept-badge-glass">
                  Blood Group: {profile.bloodGroup}
                </span>
                <span className="dept-badge-glass">
                  <ShieldCheck
                    size={12}
                    style={{ marginRight: 4, verticalAlign: 'middle' }}
                  />
                  ABHA Linked
                </span>
              </div>
              <h2>{patientDisplayName} — Digital Health Portal</h2>
              <div className="portal-hero-sub">
                ABHA ID: {profile.abhaId} • {profile.tpaInsurer}
              </div>
            </div>
          </div>

          <div className="dept-kpi-row">
            <div className="dept-kpi">
              <Calendar size={15} />
              <span>{confirmedBookings.length} Active Appointments</span>
            </div>
            <div className="dept-kpi">
              <FileText size={15} />
              <span>{combinedReports.length} NABL Lab Reports</span>
            </div>
            <div className="dept-kpi">
              <Pill size={15} />
              <span>{PRESCRIPTIONS.length} E-Prescriptions</span>
            </div>
            <div className="dept-kpi">
              <Receipt size={15} />
              <span>
                {pendingBillTotal > 0
                  ? `₹${pendingBillTotal} Due`
                  : 'All Bills Paid'}
              </span>
            </div>
          </div>
        </div>

        {/* STICKY 6-TAB PORTAL NAVIGATION */}
        <div className="dept-tabs-bar">
          {[
            { id: 'overview', label: 'Dashboard' },
            { id: 'bookings', label: `Appointments (${bookings.length})` },
            { id: 'reports', label: `Lab Reports (${combinedReports.length})` },
            { id: 'prescriptions', label: `Prescriptions (${PRESCRIPTIONS.length})` },
            { id: 'billing', label: 'Billing & Invoices' },
            { id: 'healthcard', label: 'UHID & Family Card' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`dept-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* INLINE STATUS NOTIFICATION BANNER */}
        {portalNotice && (
          <div className="portal-notice-bar">
            <CheckCircle2 size={16} /> <span>{portalNotice}</span>
          </div>
        )}

        {/* PORTAL BODY */}
        <div className="modal-body dept-modal-body">
          {/* =====================================================
              TAB 1: HEALTH DASHBOARD OVERVIEW
             ===================================================== */}
          {activeTab === 'overview' && (
            <div className="dept-overview-grid">
              {/* Left: Upcoming Visit + Quick Shortcuts */}
              <div className="dept-info-card">
                <h4>
                  <Calendar size={17} color="#009C95" /> Next Scheduled Visit
                </h4>
                {nextAppointment ? (
                  <div className="portal-next-visit">
                    <div className="portal-next-top">
                      <strong>{nextAppointment.doctor}</strong>
                      <span className="status-pill">{nextAppointment.status}</span>
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--tez-primary)', fontWeight: 600 }}>
                      {nextAppointment.speciality}
                    </div>
                    <div style={{ fontSize: '0.82rem', opacity: 0.85, margin: '4px 0 8px' }}>
                      {nextAppointment.hospital}
                    </div>
                    <div className="portal-visit-time">
                      <Clock size={14} /> {nextAppointment.date} at {nextAppointment.slot} •{' '}
                      {nextAppointment.type}
                    </div>
                    <div className="portal-visit-actions">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => handlePrintBookingSlip(nextAppointment)}
                      >
                        <Printer size={14} /> Print Slip
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => setActiveTab('bookings')}
                      >
                        Manage Visit
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="portal-empty-box">
                    <p style={{ fontSize: '0.86rem', marginBottom: 10 }}>
                      No upcoming confirmed appointments.
                    </p>
                    {typeof onOpenBooking === 'function' && (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => {
                          onClose();
                          onOpenBooking();
                        }}
                      >
                        <CalendarPlus size={14} /> Book Appointment
                      </button>
                    )}
                  </div>
                )}

                <h4 style={{ marginTop: 18, marginBottom: 10 }}>
                  <Sparkles size={17} color="#009C95" /> Quick Portal Actions
                </h4>
                <div className="portal-quick-grid">
                  <button
                    type="button"
                    className="dept-condition-pill portal-quick-btn"
                    onClick={() => setActiveTab('reports')}
                  >
                    <FileText size={15} color="#009C95" /> View Lab Reports
                  </button>
                  <button
                    type="button"
                    className="dept-condition-pill portal-quick-btn"
                    onClick={() => setActiveTab('prescriptions')}
                  >
                    <Pill size={15} color="#009C95" /> Order Rx Refill
                  </button>
                  <button
                    type="button"
                    className="dept-condition-pill portal-quick-btn"
                    onClick={() => setActiveTab('billing')}
                  >
                    <Receipt size={15} color="#009C95" /> Tax Invoices
                  </button>
                  <button
                    type="button"
                    className="dept-condition-pill portal-quick-btn"
                    onClick={() => setActiveTab('healthcard')}
                  >
                    <CreditCard size={15} color="#009C95" /> Digital Health Card
                  </button>
                </div>
              </div>

              {/* Right: Personal Health Vitals Tracker */}
              <div className="dept-info-card">
                <div className="portal-card-head-row">
                  <h4 style={{ marginBottom: 0 }}>
                    <HeartPulse size={17} color="#009C95" /> My Health Vitals
                  </h4>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => {
                      setVitalsDraft(vitals);
                      setEditingVitals((p) => !p);
                    }}
                  >
                    {editingVitals ? 'Cancel' : 'Log Vitals'}
                  </button>
                </div>
                <div style={{ fontSize: '0.76rem', opacity: 0.78, marginBottom: 12 }}>
                  Last recorded: {vitals.updatedAt}
                </div>

                {editingVitals ? (
                  <form onSubmit={handleSaveVitals} className="portal-vitals-form">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>Blood Pressure (mmHg)</label>
                        <input
                          type="text"
                          value={vitalsDraft.bp}
                          onChange={(e) =>
                            setVitalsDraft((p) => ({ ...p, bp: e.target.value }))
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label>Heart Rate</label>
                        <input
                          type="text"
                          value={vitalsDraft.heartRate}
                          onChange={(e) =>
                            setVitalsDraft((p) => ({ ...p, heartRate: e.target.value }))
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label>Fasting Sugar</label>
                        <input
                          type="text"
                          value={vitalsDraft.sugar}
                          onChange={(e) =>
                            setVitalsDraft((p) => ({ ...p, sugar: e.target.value }))
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label>Weight / SpO2</label>
                        <input
                          type="text"
                          value={vitalsDraft.weight}
                          onChange={(e) =>
                            setVitalsDraft((p) => ({ ...p, weight: e.target.value }))
                          }
                        />
                      </div>
                    </div>
                    <button type="submit" className="btn btn-primary btn-sm">
                      Save Vitals
                    </button>
                  </form>
                ) : (
                  <div className="portal-vitals-grid">
                    <div className="portal-vital-tile">
                      <span>Blood Pressure</span>
                      <strong>{vitals.bp}</strong>
                      <small>Optimal</small>
                    </div>
                    <div className="portal-vital-tile">
                      <span>Heart Rate</span>
                      <strong>{vitals.heartRate}</strong>
                      <small>Normal Sinus</small>
                    </div>
                    <div className="portal-vital-tile">
                      <span>Fasting Glucose</span>
                      <strong>{vitals.sugar}</strong>
                      <small>Normal Range</small>
                    </div>
                    <div className="portal-vital-tile">
                      <span>Weight &amp; SpO2</span>
                      <strong>
                        {vitals.weight} • {vitals.spo2}
                      </strong>
                      <small>Healthy</small>
                    </div>
                  </div>
                )}

                <div className="dept-readiness-box" style={{ marginTop: 14 }}>
                  <div>
                    <strong>Known Allergies:</strong> {profile.allergies}
                  </div>
                  <div>
                    <strong>Emergency Contact:</strong> {profile.emergencyContact}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =====================================================
              TAB 2: MY APPOINTMENTS (RESCHEDULE, PRINT, CANCEL)
             ===================================================== */}
          {activeTab === 'bookings' && (
            <div>
              <div className="portal-toolbar-row">
                <div className="spec-cat-tabs">
                  {['All', 'Confirmed', 'Cancelled'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      className={`tab-btn ${bookingFilter === st ? 'active' : ''}`}
                      onClick={() => setBookingFilter(st)}
                    >
                      {st}
                    </button>
                  ))}
                </div>
                <div className="spec-search-wrap" style={{ minWidth: 220 }}>
                  <Search size={15} className="spec-search-icon" />
                  <input
                    type="text"
                    value={bookingSearch}
                    onChange={(e) => setBookingSearch(e.target.value)}
                    placeholder="Search ID, doctor, hospital..."
                  />
                </div>
              </div>

              {filteredBookings.length === 0 ? (
                <div className="portal-empty-box">
                  <p style={{ marginBottom: 10 }}>No appointments found for this filter.</p>
                  {typeof onOpenBooking === 'function' && (
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => {
                        onClose();
                        onOpenBooking();
                      }}
                    >
                      <CalendarPlus size={14} /> Book New Appointment
                    </button>
                  )}
                </div>
              ) : (
                filteredBookings.map((b) => (
                  <div key={b.id} className="dept-info-card portal-booking-card">
                    <div className="portal-booking-main">
                      <div>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            flexWrap: 'wrap',
                            marginBottom: 4,
                          }}
                        >
                          <strong style={{ color: 'var(--tez-deep)' }}>{b.id}</strong>
                          <span
                            className={`status-pill ${
                              b.status === 'Cancelled' ? 'cancelled' : ''
                            }`}
                          >
                            {b.status}
                          </span>
                          <span className="portal-mode-tag">{b.type}</span>
                        </div>
                        <div style={{ fontSize: '0.96rem', fontWeight: 700, color: 'var(--tez-deep)' }}>
                          {b.doctor} • {b.speciality}
                        </div>
                        <div style={{ fontSize: '0.82rem', opacity: 0.85, margin: '2px 0' }}>
                          Patient: {b.patientName} | {b.hospital}
                        </div>
                        <div style={{ fontSize: '0.84rem', color: 'var(--tez-primary)', fontWeight: 700 }}>
                          <Clock size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />
                          {b.date} at {b.slot}
                        </div>
                      </div>

                      <div className="portal-booking-actions">
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => handlePrintBookingSlip(b)}
                        >
                          <Printer size={14} /> Slip
                        </button>

                        {b.status !== 'Cancelled' && (
                          <>
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              onClick={() => {
                                setRescheduleId(rescheduleId === b.id ? null : b.id);
                                setRescheduleDate(b.date);
                                setRescheduleSlot(b.slot);
                                setConfirmCancelId(null);
                              }}
                            >
                              <RefreshCw size={14} /> Reschedule
                            </button>

                            {confirmCancelId === b.id ? (
                              <button
                                type="button"
                                className="btn btn-sm portal-danger-btn"
                                onClick={() => {
                                  onCancelBooking(b.id);
                                  setConfirmCancelId(null);
                                }}
                              >
                                Confirm Cancel?
                              </button>
                            ) : (
                              <button
                                type="button"
                                className="btn btn-outline btn-sm"
                                onClick={() => {
                                  setConfirmCancelId(b.id);
                                  setRescheduleId(null);
                                }}
                              >
                                <Trash2 size={14} /> Cancel
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </div>

                    {/* Inline Reschedule Drawer */}
                    {rescheduleId === b.id && (
                      <div className="portal-reschedule-drawer">
                        <div className="form-grid" style={{ marginBottom: 10 }}>
                          <div className="form-group" style={{ marginBottom: 0 }}>
                            <label>New Date</label>
                            <input
                              type="date"
                              value={rescheduleDate}
                              onChange={(e) => setRescheduleDate(e.target.value)}
                            />
                          </div>
                          <div className="form-group" style={{ marginBottom: 0 }}>
                            <label>New Time Slot</label>
                            <select
                              value={rescheduleSlot}
                              onChange={(e) => setRescheduleSlot(e.target.value)}
                            >
                              {RESCHEDULE_SLOTS.map((sl) => (
                                <option key={sl} value={sl}>
                                  {sl}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => handleConfirmReschedule(b.id)}
                          >
                            Save New Slot
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => setRescheduleId(null)}
                          >
                            Close
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

          {/* =====================================================
              TAB 3: NABL LAB REPORTS & BIOMARKER BREAKDOWN
             ===================================================== */}
          {activeTab === 'reports' && (
            <div>
              <div className="portal-toolbar-row">
                <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                  <label>Search by UHID or Report ID (Demo UHID: TZ-2026-101)</label>
                  <input
                    type="text"
                    value={uhidQuery}
                    onChange={(e) => setUhidQuery(e.target.value)}
                    placeholder="Enter UHID, Test Name, or Report ID..."
                  />
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  style={{ alignSelf: 'flex-end' }}
                  onClick={() => setAddReportOpen((p) => !p)}
                >
                  <PlusCircle size={14} /> {addReportOpen ? 'Close Form' : 'Add External Report'}
                </button>
              </div>

              {addReportOpen && (
                <form
                  onSubmit={handleAddExternalReport}
                  className="dept-info-card"
                  style={{ marginBottom: 16 }}
                >
                  <h4>Add External Lab Report to Your Health Locker</h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Test / Panel Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Thyroid Profile (T3, T4, TSH)"
                        value={newReportForm.testName}
                        onChange={(e) =>
                          setNewReportForm((p) => ({ ...p, testName: e.target.value }))
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label>Lab / Hospital Name</label>
                      <input
                        type="text"
                        value={newReportForm.hospital}
                        onChange={(e) =>
                          setNewReportForm((p) => ({ ...p, hospital: e.target.value }))
                        }
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Key Results Summary *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., TSH: 2.1 uIU/mL | Free T4: 1.2 ng/dL (Normal)"
                      value={newReportForm.summary}
                      onChange={(e) =>
                        setNewReportForm((p) => ({ ...p, summary: e.target.value }))
                      }
                    />
                  </div>
                  <button type="submit" className="btn btn-primary btn-sm">
                    Save to My Lab Reports
                  </button>
                </form>
              )}

              {combinedReports.length === 0 ? (
                <div className="portal-empty-box">
                  <p>No reports found for &ldquo;{uhidQuery}&rdquo;. Try TZ-2026-101.</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {combinedReports.map((rep) => {
                    const biomarkers = REPORT_BIOMARKERS[rep.id] || [];
                    const isExpanded = expandedReportId === rep.id;
                    return (
                      <div key={rep.id} className="dept-info-card">
                        <div className="portal-booking-main">
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                              <strong style={{ color: 'var(--tez-deep)', fontSize: '0.98rem' }}>
                                {rep.testName}
                              </strong>
                              <span className="status-pill">{rep.status}</span>
                            </div>
                            <div style={{ fontSize: '0.8rem', opacity: 0.82, marginTop: 3 }}>
                              Report ID: {rep.id} • UHID: {rep.uhid} • {rep.date} • {rep.hospital}
                            </div>
                          </div>

                          <div className="portal-booking-actions">
                            {biomarkers.length > 0 && (
                              <button
                                type="button"
                                className="btn btn-outline btn-sm"
                                onClick={() =>
                                  setExpandedReportId(isExpanded ? null : rep.id)
                                }
                              >
                                <Activity size={14} />{' '}
                                {isExpanded ? 'Hide Values' : 'Biomarkers'}
                              </button>
                            )}
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              onClick={() => handlePrintLabReport(rep)}
                            >
                              <Download size={14} /> Print / PDF
                            </button>
                          </div>
                        </div>

                        <div className="dept-readiness-box" style={{ marginTop: 12 }}>
                          {rep.summary}
                        </div>

                        {isExpanded && biomarkers.length > 0 && (
                          <div className="compare-table-wrap" style={{ marginTop: 12 }}>
                            <table className="compare-table">
                              <thead>
                                <tr>
                                  <th>Biomarker</th>
                                  <th>Result</th>
                                  <th>Normal Range</th>
                                  <th>Status</th>
                                </tr>
                              </thead>
                              <tbody>
                                {biomarkers.map((m) => (
                                  <tr key={m.param}>
                                    <td>{m.param}</td>
                                    <td>
                                      <strong>
                                        {m.value} {m.unit}
                                      </strong>
                                    </td>
                                    <td>{m.range}</td>
                                    <td>
                                      <span className="status-pill">{m.flag}</span>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* =====================================================
              TAB 4: DIGITAL E-PRESCRIPTIONS & PHARMACY REFILL
             ===================================================== */}
          {activeTab === 'prescriptions' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {PRESCRIPTIONS.map((rx) => {
                const isRefilled = refilledIds.includes(rx.id);
                return (
                  <div key={rx.id} className="dept-info-card">
                    <div className="portal-booking-main" style={{ marginBottom: 12 }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                          <strong style={{ color: 'var(--tez-deep)' }}>{rx.id}</strong>
                          <span className="dept-cost-pill">{rx.speciality}</span>
                        </div>
                        <div style={{ fontSize: '0.94rem', fontWeight: 700, marginTop: 4, color: 'var(--tez-deep)' }}>
                          {rx.doctor}
                        </div>
                        <div style={{ fontSize: '0.8rem', opacity: 0.82 }}>
                          {rx.date} • {rx.hospital}
                        </div>
                      </div>

                      <button
                        type="button"
                        className={`btn btn-sm ${
                          isRefilled ? 'btn-outline' : 'btn-primary'
                        }`}
                        onClick={() => {
                          if (!isRefilled) {
                            setRefilledIds((prev) => [...prev, rx.id]);
                            flashNotice(
                              `Pharmacy refill order placed for ${rx.id}. Doorstep delivery in 2 hours.`
                            );
                          }
                        }}
                      >
                        <Pill size={14} />{' '}
                        {isRefilled ? 'Refill Requested ✓' : 'Order Medicine Refill'}
                      </button>
                    </div>

                    <div style={{ fontSize: '0.84rem', marginBottom: 10 }}>
                      <strong>Clinical Note:</strong> {rx.diagnosis}
                    </div>

                    <div className="portal-meds-list">
                      {rx.medicines.map((med) => (
                        <div key={med.name} className="dept-condition-pill portal-med-row">
                          <div>
                            <strong>{med.name}</strong>
                            <div style={{ fontSize: '0.78rem', opacity: 0.82 }}>
                              {med.timing}
                            </div>
                          </div>
                          <span className="dept-hub-chip">{med.duration}</span>
                        </div>
                      ))}
                    </div>

                    <div className="dept-readiness-box" style={{ marginTop: 12 }}>
                      <strong>Doctor&apos;s Advice:</strong> {rx.advice}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* =====================================================
              TAB 5: BILLING, INVOICES & INSTANT PAY
             ===================================================== */}
          {activeTab === 'billing' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="portal-billing-summary">
                <div>
                  <span style={{ fontSize: '0.8rem', opacity: 0.84 }}>
                    Insurance &amp; TPA Status
                  </span>
                  <div style={{ fontWeight: 700, color: 'var(--tez-deep)' }}>
                    {profile.tpaInsurer} (Policy: {profile.policyNo})
                  </div>
                </div>
                <div className="dept-cost-pill">
                  Pending Due: ₹{pendingBillTotal.toLocaleString('en-IN')}
                </div>
              </div>

              {invoices.map((inv) => (
                <div key={inv.id} className="dept-info-card">
                  <div className="portal-booking-main" style={{ marginBottom: 10 }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <strong style={{ color: 'var(--tez-deep)' }}>{inv.id}</strong>
                        <span
                          className={`status-pill ${
                            inv.status === 'Pending' ? 'portal-pill-warn' : ''
                          }`}
                        >
                          {inv.status}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.8rem', opacity: 0.82, marginTop: 2 }}>
                        {inv.date} • {inv.hospital} • {inv.paymentMode}
                      </div>
                    </div>

                    <div className="portal-booking-actions">
                      <span className="dept-cost-pill">
                        ₹{inv.total.toLocaleString('en-IN')}
                      </span>
                      {inv.status === 'Pending' && (
                        <button
                          type="button"
                          className="btn btn-yellow btn-sm"
                          onClick={() => handlePayInvoice(inv.id)}
                        >
                          <CreditCard size={14} /> Pay ₹{inv.total} Now
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => handlePrintInvoice(inv)}
                      >
                        <Download size={14} /> Invoice
                      </button>
                    </div>
                  </div>

                  <div className="portal-inv-lines">
                    {inv.items.map((it) => (
                      <div key={it.desc} className="portal-inv-line">
                        <span>{it.desc}</span>
                        <strong>₹{it.amount.toLocaleString('en-IN')}</strong>
                      </div>
                    ))}
                    {inv.discount > 0 && (
                      <div className="portal-inv-line" style={{ color: 'var(--tez-primary)' }}>
                        <span>Wellness Member Discount</span>
                        <strong>- ₹{inv.discount.toLocaleString('en-IN')}</strong>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* =====================================================
              TAB 6: DIGITAL UHID / ABHA HEALTH CARD & FAMILY
             ===================================================== */}
          {activeTab === 'healthcard' && (
            <div className="dept-overview-grid">
              {/* Left: Metallic Digital UHID Health Card */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="digital-uhid-card">
                  <div className="uhid-card-top">
                    <div>
                      <div className="uhid-card-brand">TEZTECCH HEALTHCARE</div>
                      <div className="uhid-card-sub">
                        SMART DIGITAL PATIENT HEALTH CARD
                      </div>
                    </div>
                    <span className="dept-badge-yellow">ABHA Verified</span>
                  </div>

                  <div className="uhid-card-holder">{patientDisplayName}</div>

                  <div className="uhid-card-grid">
                    <div>
                      <span>UHID Number</span>
                      <strong>{profile.uhid}</strong>
                    </div>
                    <div>
                      <span>Blood Group</span>
                      <strong>{profile.bloodGroup}</strong>
                    </div>
                    <div>
                      <span>ABHA ID</span>
                      <strong>{profile.abhaId}</strong>
                    </div>
                    <div>
                      <span>TPA Policy</span>
                      <strong>{profile.policyNo}</strong>
                    </div>
                  </div>

                  <div className="uhid-card-foot">
                    <span>Valid across all 36+ Teztecch facilities</span>
                    <button
                      type="button"
                      className="uhid-copy-btn"
                      onClick={handleCopyUhid}
                    >
                      {copiedUhid ? <Check size={13} /> : <Copy size={13} />}{' '}
                      {copiedUhid ? 'Copied' : 'Copy UHID'}
                    </button>
                  </div>
                </div>

                <div className="dept-info-card">
                  <h4>
                    <Users size={17} color="#009C95" /> Linked Family Profiles
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {FAMILY_MEMBERS.map((fm) => (
                      <div key={fm.uhid} className="dept-condition-pill portal-med-row">
                        <div>
                          <strong>
                            {fm.relation === 'Self' ? patientDisplayName : fm.name}
                          </strong>
                          <div style={{ fontSize: '0.76rem', opacity: 0.8 }}>
                            {fm.relation} • UHID: {fm.uhid}
                          </div>
                        </div>
                        <span className="dept-hub-chip">{fm.age}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Emergency Profile & Allergy Details */}
              <div className="dept-info-card">
                <div className="portal-card-head-row" style={{ marginBottom: 12 }}>
                  <h4 style={{ marginBottom: 0 }}>
                    <AlertCircle size={17} color="#009C95" /> Medical Safety &amp; TPA
                    Profile
                  </h4>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => {
                      setProfileDraft(profile);
                      setEditingProfile((p) => !p);
                    }}
                  >
                    {editingProfile ? 'Cancel' : 'Edit Profile'}
                  </button>
                </div>

                {editingProfile ? (
                  <form onSubmit={handleSaveProfile}>
                    <div className="form-group">
                      <label>Blood Group</label>
                      <input
                        type="text"
                        value={profileDraft.bloodGroup}
                        onChange={(e) =>
                          setProfileDraft((p) => ({ ...p, bloodGroup: e.target.value }))
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label>Known Allergies</label>
                      <input
                        type="text"
                        value={profileDraft.allergies}
                        onChange={(e) =>
                          setProfileDraft((p) => ({ ...p, allergies: e.target.value }))
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label>Emergency Contact</label>
                      <input
                        type="text"
                        value={profileDraft.emergencyContact}
                        onChange={(e) =>
                          setProfileDraft((p) => ({
                            ...p,
                            emergencyContact: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label>TPA / Insurance Provider</label>
                      <input
                        type="text"
                        value={profileDraft.tpaInsurer}
                        onChange={(e) =>
                          setProfileDraft((p) => ({ ...p, tpaInsurer: e.target.value }))
                        }
                      />
                    </div>
                    <button type="submit" className="btn btn-primary btn-sm">
                      Save Medical Profile
                    </button>
                  </form>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.86rem' }}>
                    <div className="dept-condition-pill">
                      <div style={{ fontSize: '0.74rem', opacity: 0.78 }}>Blood Group</div>
                      <strong>{profile.bloodGroup}</strong>
                    </div>
                    <div className="dept-condition-pill">
                      <div style={{ fontSize: '0.74rem', opacity: 0.78 }}>Allergies &amp; Alerts</div>
                      <strong>{profile.allergies}</strong>
                    </div>
                    <div className="dept-condition-pill">
                      <div style={{ fontSize: '0.74rem', opacity: 0.78 }}>Emergency Contact</div>
                      <strong>{profile.emergencyContact}</strong>
                    </div>
                    <div className="dept-condition-pill">
                      <div style={{ fontSize: '0.74rem', opacity: 0.78 }}>Cashless TPA Insurer</div>
                      <strong>{profile.tpaInsurer}</strong>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* BOTTOM PORTAL CTA BAR */}
          <div className="dept-bottom-cta">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.84rem' }}>
              <PhoneCall size={15} color="#009C95" />
              <span>
                Need help with reports or TPA pre-authorisation? Call{' '}
                <strong>+91 712 274 0100</strong>
              </span>
            </div>
            {typeof onOpenBooking === 'function' && (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  onClose();
                  onOpenBooking();
                }}
              >
                <CalendarPlus size={14} /> Book New Appointment
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}