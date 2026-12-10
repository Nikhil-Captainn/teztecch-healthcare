import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  CheckCircle2,
  Calendar,
  Clock,
  Building2,
  Stethoscope,
  Video,
  FileText,
  User,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Printer,
  CreditCard,
  Sparkles,
  AlertCircle,
} from 'lucide-react';
import { DOCTORS, HOSPITALS, SPECIALITIES } from '../data/mockData';

const DEFAULT_SLOTS = [
  '09:30 AM',
  '10:00 AM',
  '11:30 AM',
  '02:30 PM',
  '04:30 PM',
  '06:00 PM',
];

const PAYMENT_OPTIONS = [
  { id: 'Pay at Hospital Desk', desc: 'UPI, Card or Cash at OPD counter' },
  { id: 'Cashless TPA / Insurance', desc: 'Verify policy at admission desk' },
  { id: 'Pay Online via Portal', desc: 'Instant digital receipt in Portal' },
];

function getNextFiveDates() {
  const days = [];
  const wkFmt = new Intl.DateTimeFormat('en-IN', { weekday: 'short' });
  const dtFmt = new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short' });
  for (let i = 0; i < 5; i += 1) {
    const d = new Date(Date.now() + i * 86400000);
    days.push({
      iso: d.toISOString().split('T')[0],
      label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : wkFmt.format(d),
      text: dtFmt.format(d),
    });
  }
  return days;
}

function printBookingPass(booking) {
  const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Teztecch Appointment Pass</title>
  <style>
    body { font-family: Arial, sans-serif; color: #1e293b; padding: 32px; max-width: 700px; margin: 0 auto; }
    .hdr { border-bottom: 3px solid #009C95; padding-bottom: 12px; margin-bottom: 18px; display: flex; justify-content: space-between; }
    .brand { font-size: 20px; font-weight: 800; color: #009C95; }
    .box { background: #f3f5f5; border: 1px solid #dce6e5; border-radius: 8px; padding: 14px; margin-bottom: 16px; }
    table { width: 100%; border-collapse: collapse; }
    th, td { border: 1px solid #cbd5e1; padding: 9px 12px; text-align: left; font-size: 13px; }
    th { background: #d9f3f0; color: #003b3a; width: 35%; }
  </style>
</head>
<body>
  <div class="hdr">
    <div>
      <div class="brand">TEZTECCH HEALTHCARE</div>
      <div style="font-size:12px;color:#064E4B;">Confirmed Digital Appointment Pass</div>
    </div>
    <div style="text-align:right;font-size:12px;">
      <div>24x7 Helpline: 1066</div>
      <div>+91 712 274 0100</div>
    </div>
  </div>
  <div class="box">
    <strong>Patient:</strong> ${booking.patientName} (${booking.phone})<br/>
    <strong>UHID:</strong> ${booking.uhid || 'New Registration'} &nbsp;|&nbsp; <strong>Payment:</strong> ${booking.paymentMethod}
  </div>
  <table>
    <tr><th>Consultation Mode</th><td>${booking.type}</td></tr>
    <tr><th>Doctor</th><td>${booking.doctor}</td></tr>
    <tr><th>Speciality</th><td>${booking.speciality}</td></tr>
    <tr><th>Hospital Campus</th><td>${booking.hospital}</td></tr>
    <tr><th>Date &amp; Time Slot</th><td><strong>${booking.date} at ${booking.slot}</strong></td></tr>
    <tr><th>Indicative Fee</th><td>${booking.feeDisplay}</td></tr>
  </table>
  <p style="margin-top:20px;font-size:12px;color:#64748b;">Please arrive 15 minutes before your scheduled slot with a valid photo ID.</p>
  <script>window.onload = function() { window.print(); };</script>
</body>
</html>`;

  const w = window.open('', '_blank', 'width=760,height=780');
  if (w) {
    w.document.open();
    w.document.write(html);
    w.document.close();
  }
}

export default function BookingModal({
  isOpen,
  initialData,
  onClose,
  onSubmitBooking,
}) {
  const upcomingDates = useMemo(() => getNextFiveDates(), []);
  const [step, setStep] = useState(1);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedData, setConfirmedData] = useState(null);

  const [form, setForm] = useState({
    patientName: '',
    phone: '',
    email: '',
    age: '',
    gender: 'Prefer not to say',
    uhid: '',
    hospital: HOSPITALS[0].name,
    speciality: SPECIALITIES[0].name,
    doctor: DOCTORS[0].name,
    date: getNextFiveDates()[1].iso,
    slot: '10:00 AM',
    type: 'In-Person Consultation',
    paymentMethod: PAYMENT_OPTIONS[0].id,
    notes: '',
  });

  // Sync prefill data & reset wizard step whenever modal opens
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setErrorMsg('');
      setConfirmedData(null);
      if (initialData) {
        setForm((prev) => ({
          ...prev,
          hospital: initialData.hospital || prev.hospital,
          speciality: initialData.speciality || prev.speciality,
          doctor: initialData.doctor || prev.doctor,
          date: initialData.date || prev.date,
          slot: initialData.slot || prev.slot,
          type: initialData.type || 'In-Person Consultation',
        }));
      }
    }
  }, [isOpen, initialData]);

  const selectedDoctorObj = useMemo(
    () => DOCTORS.find((d) => d.name === form.doctor) || DOCTORS[0],
    [form.doctor]
  );

  const availableSlots = useMemo(() => {
    const merged = Array.from(
      new Set([...(selectedDoctorObj?.slots || []), ...DEFAULT_SLOTS])
    );
    if (form.slot && !merged.includes(form.slot)) {
      return [form.slot, ...merged];
    }
    return merged;
  }, [selectedDoctorObj, form.slot]);

  const isFreeEstimate =
    form.type.toLowerCase().includes('estimate') ||
    form.type.toLowerCase().includes('second opinion');

  const feeDisplay = isFreeEstimate
    ? '₹0 (Free Desk)'
    : `₹${selectedDoctorObj.fee}`;

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setErrorMsg('');
    if (name === 'doctor') {
      const matched = DOCTORS.find((d) => d.name === value);
      setForm((prev) => ({
        ...prev,
        doctor: value,
        speciality: matched ? matched.speciality : prev.speciality,
        hospital: matched ? matched.hospital : prev.hospital,
        slot: matched?.slots?.[0] || prev.slot,
      }));
      return;
    }
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = form.patientName.trim();
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (!cleanName) {
      setErrorMsg('Please enter the patient’s full name.');
      return;
    }
    if (digitsOnly.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    const payload = {
      ...form,
      patientName: cleanName,
      phone: form.phone.trim(),
    };
    onSubmitBooking(payload);
    setConfirmedData({ ...payload, feeDisplay });
  };

  const handleCloseAll = () => {
    setConfirmedData(null);
    setStep(1);
    setErrorMsg('');
    onClose();
  };

  const isCustomType = ![
    'In-Person Consultation',
    'Video Tele-Consultation',
    'Cost Estimate & Second Opinion',
  ].includes(form.type);

  return (
    <div className="modal-backdrop" onClick={handleCloseAll}>
      <div
        className="modal-box modal-box-xl dept-page-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* TOP WIZARD HEADER */}
        <div className="booking-wizard-hero">
          <button
            type="button"
            className="modal-close dept-close-btn"
            onClick={handleCloseAll}
            aria-label="Close booking modal"
          >
            <X size={18} />
          </button>

          <div className="dept-hero-top" style={{ marginBottom: 6 }}>
            <span className="dept-badge-yellow">Instant Confirmation</span>
            <span className="dept-badge-glass">
              <ShieldCheck
                size={12}
                style={{ marginRight: 4, verticalAlign: 'middle' }}
              />
              Cashless TPA &amp; NABL Linked
            </span>
          </div>

          <h2>
            {confirmedData
              ? 'Appointment Confirmed!'
              : 'Book Consultation or Treatment Estimate'}
          </h2>
          <p className="booking-wizard-sub">
            {confirmedData
              ? 'Your booking is saved in the Teztecch Patient Portal. Print your pass or close to continue.'
              : 'Complete 3 quick steps to lock your slot with Teztecch clinical specialists.'}
          </p>

          {!confirmedData && (
            <div className="booking-stepper">
              {[
                { num: 1, label: '1. Specialist & Mode' },
                { num: 2, label: '2. Date & Slot' },
                { num: 3, label: '3. Patient Details' },
              ].map((s) => (
                <button
                  key={s.num}
                  type="button"
                  className={`booking-step-pill ${
                    step === s.num ? 'active' : step > s.num ? 'done' : ''
                  }`}
                  onClick={() => setStep(s.num)}
                >
                  {step > s.num && <CheckCircle2 size={13} />}
                  {s.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* BODY */}
        <div className="modal-body dept-modal-body">
          {confirmedData ? (
            /* =====================================================
               CONFIRMED APPOINTMENT PASS SCREEN
               ===================================================== */
            <div className="booking-confirmed-wrap">
              <div className="booking-confirmed-banner">
                <CheckCircle2 size={44} color="#009C95" />
                <div>
                  <h3>Booking Successfully Logged</h3>
                  <p style={{ fontSize: '0.88rem' }}>
                    SMS &amp; Patient Portal pass generated for{' '}
                    <strong>{confirmedData.patientName}</strong> ({confirmedData.phone}).
                  </p>
                </div>
              </div>

              <div className="dept-overview-grid" style={{ marginBottom: 18 }}>
                <div className="dept-info-card">
                  <h4>
                    <Stethoscope size={16} color="#009C95" /> Consultation Summary
                  </h4>
                  <div className="booking-pass-rows">
                    <div>
                      <span>Mode:</span> <strong>{confirmedData.type}</strong>
                    </div>
                    <div>
                      <span>Doctor:</span> <strong>{confirmedData.doctor}</strong>
                    </div>
                    <div>
                      <span>Speciality:</span>{' '}
                      <strong>{confirmedData.speciality}</strong>
                    </div>
                    <div>
                      <span>Hospital:</span> <strong>{confirmedData.hospital}</strong>
                    </div>
                  </div>
                </div>

                <div className="dept-info-card">
                  <h4>
                    <Calendar size={16} color="#009C95" /> Schedule &amp; Payment
                  </h4>
                  <div className="booking-pass-rows">
                    <div>
                      <span>Date:</span> <strong>{confirmedData.date}</strong>
                    </div>
                    <div>
                      <span>Slot:</span> <strong>{confirmedData.slot}</strong>
                    </div>
                    <div>
                      <span>Payment Mode:</span>{' '}
                      <strong>{confirmedData.paymentMethod}</strong>
                    </div>
                    <div>
                      <span>Indicative Fee:</span>{' '}
                      <strong style={{ color: 'var(--tez-primary)' }}>
                        {confirmedData.feeDisplay}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="booking-confirmed-actions">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => printBookingPass(confirmedData)}
                >
                  <Printer size={16} /> Print Appointment Pass
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleCloseAll}
                >
                  Done &amp; Return
                </button>
              </div>
            </div>
          ) : (
            /* =====================================================
               TWO-COLUMN WIZARD + LIVE SUMMARY SIDEBAR
               ===================================================== */
            <form onSubmit={handleSubmit} className="booking-wizard-grid">
              {/* LEFT: ACTIVE STEP FIELDS */}
              <div className="booking-form-col">
                {errorMsg && (
                  <div className="booking-error-bar">
                    <AlertCircle size={16} /> <span>{errorMsg}</span>
                  </div>
                )}

                {/* STEP 1: CONSULTATION MODE & SPECIALIST */}
                {step === 1 && (
                  <div className="dept-info-card">
                    <h4>
                      <Stethoscope size={17} color="#009C95" /> Choose Consultation Mode
                      &amp; Doctor
                    </h4>

                    {isCustomType && (
                      <div className="dept-readiness-box" style={{ marginBottom: 14 }}>
                        <strong>Selected Request:</strong> {form.type}
                      </div>
                    )}

                    <div className="booking-mode-cards">
                      {[
                        {
                          id: 'In-Person Consultation',
                          icon: Building2,
                          sub: 'Visit hospital OPD',
                        },
                        {
                          id: 'Video Tele-Consultation',
                          icon: Video,
                          sub: 'HD online doctor call',
                        },
                        {
                          id: 'Cost Estimate & Second Opinion',
                          icon: FileText,
                          sub: 'Free package quote',
                        },
                      ].map((m) => {
                        const IconComp = m.icon;
                        const active = form.type === m.id;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            className={`booking-mode-tile ${active ? 'active' : ''}`}
                            onClick={() => setForm((p) => ({ ...p, type: m.id }))}
                          >
                            <IconComp size={18} />
                            <div>
                              <strong>{m.id.split(' ')[0]}</strong>
                              <span>{m.sub}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="form-group">
                      <label>Select Hospital Campus</label>
                      <select
                        name="hospital"
                        value={form.hospital}
                        onChange={handleChange}
                      >
                        {HOSPITALS.map((h) => (
                          <option key={h.id} value={h.name}>
                            {h.city} – {h.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-grid">
                      <div className="form-group">
                        <label>Speciality</label>
                        <select
                          name="speciality"
                          value={form.speciality}
                          onChange={handleChange}
                        >
                          {SPECIALITIES.map((s) => (
                            <option key={s.id} value={s.name}>
                              {s.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Preferred Specialist Doctor</label>
                        <select
                          name="doctor"
                          value={form.doctor}
                          onChange={handleChange}
                        >
                          {DOCTORS.map((d) => (
                            <option key={d.id} value={d.name}>
                              {d.name} ({d.speciality.split(' ')[0]})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="booking-step-footer">
                      <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>
                        Step 1 of 3
                      </span>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => setStep(2)}
                      >
                        Next: Pick Date &amp; Slot <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2: DATE, TIME SLOT & PAYMENT */}
                {step === 2 && (
                  <div className="dept-info-card">
                    <h4>
                      <Calendar size={17} color="#009C95" /> Select Date, Time Slot &amp;
                      Payment
                    </h4>

                    <div className="doc-date-strip" style={{ marginBottom: 14 }}>
                      {upcomingDates.map((d) => (
                        <button
                          key={d.iso}
                          type="button"
                          className={`doc-date-pill ${
                            form.date === d.iso ? 'active' : ''
                          }`}
                          onClick={() => setForm((p) => ({ ...p, date: d.iso }))}
                        >
                          <span>{d.label}</span>
                          <strong>{d.text}</strong>
                        </button>
                      ))}
                    </div>

                    <div className="form-group">
                      <label>Or Pick Custom Calendar Date</label>
                      <input
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Available Time Slots</label>
                      <div className="doc-schedule-slots">
                        {availableSlots.map((sl) => (
                          <button
                            key={sl}
                            type="button"
                            className={`doc-schedule-slot-btn ${
                              form.slot === sl ? 'active' : ''
                            }`}
                            onClick={() => setForm((p) => ({ ...p, slot: sl }))}
                          >
                            <Clock size={13} /> {sl}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="form-group" style={{ marginTop: 14 }}>
                      <label>
                        <CreditCard
                          size={14}
                          style={{ marginRight: 5, verticalAlign: 'middle' }}
                        />
                        Payment / Insurance Preference
                      </label>
                      <div className="booking-pay-grid">
                        {PAYMENT_OPTIONS.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            className={`booking-pay-tile ${
                              form.paymentMethod === opt.id ? 'active' : ''
                            }`}
                            onClick={() =>
                              setForm((p) => ({ ...p, paymentMethod: opt.id }))
                            }
                          >
                            <strong>{opt.id}</strong>
                            <span>{opt.desc}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="booking-step-footer">
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => setStep(1)}
                      >
                        <ArrowLeft size={14} /> Back
                      </button>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => setStep(3)}
                      >
                        Next: Patient Details <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 3: PATIENT DETAILS & FINAL SUBMIT */}
                {step === 3 && (
                  <div className="dept-info-card">
                    <h4>
                      <User size={17} color="#009C95" /> Patient Details &amp; Clinical
                      Notes
                    </h4>

                    <div className="form-grid">
                      <div className="form-group">
                        <label>Patient Full Name *</label>
                        <input
                          type="text"
                          name="patientName"
                          required
                          placeholder="e.g., Nikhil Rathod"
                          value={form.patientName}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="form-group">
                        <label>Mobile Number *</label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          placeholder="10-digit mobile number"
                          value={form.phone}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="form-grid">
                      <div className="form-group">
                        <label>Email Address</label>
                        <input
                          type="email"
                          name="email"
                          placeholder="name@example.com"
                          value={form.email}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="form-group">
                        <label>
                          Existing UHID (Optional){' '}
                          <button
                            type="button"
                            className="booking-autofill-link"
                            onClick={() =>
                              setForm((p) => ({ ...p, uhid: 'TZ-2026-101' }))
                            }
                          >
                            Use Demo UHID
                          </button>
                        </label>
                        <input
                          type="text"
                          name="uhid"
                          placeholder="e.g., TZ-2026-101"
                          value={form.uhid}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="form-grid">
                      <div className="form-group">
                        <label>Age (Years)</label>
                        <input
                          type="number"
                          min="0"
                          max="120"
                          name="age"
                          placeholder="e.g., 23"
                          value={form.age}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="form-group">
                        <label>Gender</label>
                        <select
                          name="gender"
                          value={form.gender}
                          onChange={handleChange}
                        >
                          <option value="Prefer not to say">Prefer not to say</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Symptoms / Previous Reports Note (Optional)</label>
                      <textarea
                        rows={2}
                        name="notes"
                        placeholder="Briefly describe symptoms, ongoing medications, or preferred health package..."
                        value={form.notes}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="booking-step-footer">
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => setStep(2)}
                      >
                        <ArrowLeft size={14} /> Back
                      </button>
                      <button type="submit" className="btn btn-primary">
                        <CheckCircle2 size={17} /> Confirm Booking
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* RIGHT: LIVE BOOKING SUMMARY SIDEBAR */}
              <aside className="booking-summary-sidebar">
                <div className="dept-info-card booking-summary-card">
                  <div className="booking-sum-eyebrow">
                    <Sparkles size={13} /> Live Booking Summary
                  </div>

                  <div className="booking-sum-doc">
                    <img
                      src={selectedDoctorObj.photo}
                      alt={selectedDoctorObj.name}
                      className="booking-sum-avatar"
                    />
                    <div style={{ minWidth: 0 }}>
                      <strong style={{ color: 'var(--tez-deep)', display: 'block' }}>
                        {selectedDoctorObj.name}
                      </strong>
                      <span
                        style={{
                          fontSize: '0.78rem',
                          color: 'var(--tez-primary)',
                          fontWeight: 600,
                        }}
                      >
                        {form.speciality}
                      </span>
                      <div style={{ fontSize: '0.74rem', opacity: 0.78 }}>
                        {selectedDoctorObj.experience}
                      </div>
                    </div>
                  </div>

                  <div className="booking-sum-list">
                    <div>
                      <span>Mode</span>
                      <strong>{form.type}</strong>
                    </div>
                    <div>
                      <span>Hospital</span>
                      <strong>{form.hospital}</strong>
                    </div>
                    <div>
                      <span>Date &amp; Slot</span>
                      <strong>
                        {form.date} • {form.slot}
                      </strong>
                    </div>
                    <div>
                      <span>Payment</span>
                      <strong>{form.paymentMethod}</strong>
                    </div>
                  </div>

                  <div className="booking-sum-fee-box">
                    <span>Consultation Fee</span>
                    <strong>{feeDisplay}</strong>
                  </div>

                  <div className="booking-trust-note">
                    <ShieldCheck size={14} color="#009C95" />
                    <span>Free rescheduling &amp; cancellation via Patient Portal</span>
                  </div>
                </div>
              </aside>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}