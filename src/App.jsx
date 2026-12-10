import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, CalendarPlus } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SpecialitiesSection from './components/SpecialitiesSection';
import DoctorsSection from './components/DoctorsSection';
import HospitalsSection from './components/HospitalsSection';
import NewsAndBlogs from './components/NewsAndBlogs';
import PatientStories from './components/PatientStories';
import BookingModal from './components/BookingModal';
import PatientPortalModal from './components/PatientPortalModal';
import Footer from './components/Footer';
import { cancelBooking, createBooking, getBookings } from './services/backendService';

export default function App() {
  const [bookings, setBookings] = useState(() => getBookings());
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState(null);
  const [portalOpen, setPortalOpen] = useState(false);
  const [activeSpeciality, setActiveSpeciality] = useState(null);
  const [activeArticle, setActiveArticle] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const [theme, setTheme] = useState(
    () => localStorage.getItem('teztecch_theme') || 'light'
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('teztecch_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 4000);
  };

  const handleOpenBooking = (prefill = null) => {
    setBookingPrefill(prefill);
    setBookingModalOpen(true);
  };

  const handleSubmitBooking = (formData) => {
    const created = createBooking(formData);
    setBookings(getBookings());
    showToast(`Booking confirmed! Reference ID: ${created.id}`);
  };

  const handleCancelBooking = (id) => {
    const updated = cancelBooking(id);
    setBookings(updated);
    showToast(`Appointment ${id} has been cancelled.`);
  };

  const handleRescheduleBooking = (id, newDate, newSlot) => {
    const updated = bookings.map((item) =>
      item.id === id ? { ...item, date: newDate, slot: newSlot } : item
    );
    localStorage.setItem(
      'teztecch_healthcare_bookings_v1',
      JSON.stringify(updated)
    );
    setBookings(updated);
    showToast(`Appointment ${id} moved to ${newDate} at ${newSlot}.`);
  };

  return (
    <div>
      <Navbar
        onOpenBooking={handleOpenBooking}
        onOpenPortal={() => setPortalOpen(true)}
        bookingCount={bookings.filter((b) => b.status === 'Confirmed').length}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main>
        <Hero
          onOpenBooking={handleOpenBooking}
          onOpenPortal={() => setPortalOpen(true)}
          onSelectSpeciality={(spec) => setActiveSpeciality(spec)}
        />
        <SpecialitiesSection
          onSelectSpeciality={(spec) => setActiveSpeciality(spec)}
          onOpenBooking={handleOpenBooking}
        />
        <DoctorsSection onOpenBooking={handleOpenBooking} />
        <HospitalsSection onOpenBooking={handleOpenBooking} />
        <NewsAndBlogs
          onReadArticle={(art) => setActiveArticle(art)}
          onOpenBooking={handleOpenBooking}
        />
        <PatientStories
          onOpenBooking={handleOpenBooking}
          onOpenPortal={() => setPortalOpen(true)}
        />
      </main>

      <Footer
        onShowToast={showToast}
        onOpenBooking={handleOpenBooking}
        onOpenPortal={() => setPortalOpen(true)}
      />

      <BookingModal
        isOpen={bookingModalOpen}
        initialData={bookingPrefill}
        onClose={() => setBookingModalOpen(false)}
        onSubmitBooking={handleSubmitBooking}
      />

      <PatientPortalModal
        isOpen={portalOpen}
        bookings={bookings}
        onCancelBooking={handleCancelBooking}
        onRescheduleBooking={handleRescheduleBooking}
        onOpenBooking={handleOpenBooking}
        onClose={() => setPortalOpen(false)}
      />

      {/* Speciality Procedures Modal */}
      {activeSpeciality && (
        <div className="modal-backdrop" onClick={() => setActiveSpeciality(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{activeSpeciality.name}</h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setActiveSpeciality(null)}
              >
                <X size={18} />
              </button>
            </div>
            <div className="modal-body">
              <p style={{ marginBottom: 16 }}>{activeSpeciality.summary}</p>
              <h4 style={{ marginBottom: 10 }}>Key Medical Procedures</h4>
              <ul style={{ listStyle: 'none', display: 'grid', gap: 10, marginBottom: 20 }}>
                {activeSpeciality.procedures.map((proc) => (
                  <li
                    key={proc}
                    style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.92rem' }}
                  >
                    <CheckCircle2 size={16} color="#009C95" /> {proc}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%' }}
                onClick={() => {
                  const specName = activeSpeciality.name;
                  setActiveSpeciality(null);
                  handleOpenBooking({ speciality: specName });
                }}
              >
                <CalendarPlus size={16} /> Book {activeSpeciality.name} Consultation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* News Article Reader Modal */}
      {activeArticle && (
        <div className="modal-backdrop" onClick={() => setActiveArticle(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{activeArticle.category}</h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setActiveArticle(null)}
              >
                <X size={18} />
              </button>
            </div>
            <div className="modal-body">
              <div
                style={{
                  width: '100%',
                  height: 240,
                  borderRadius: 12,
                  overflow: 'hidden',
                  marginBottom: 16,
                  background: '#D9F3F0',
                }}
              >
                <img
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
                />
              </div>
              <div style={{ fontSize: '0.82rem', color: '#009C95', fontWeight: 600, marginBottom: 6 }}>
                {activeArticle.date} • {activeArticle.hospital}
              </div>
              <h3 style={{ marginBottom: 12 }}>{activeArticle.title}</h3>
              <p style={{ marginBottom: 18 }}>{activeArticle.content}</p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  const hosp = activeArticle.hospital;
                  setActiveArticle(null);
                  handleOpenBooking({ hospital: hosp });
                }}
              >
                Consult a Specialist
              </button>
            </div>
          </div>
        </div>
      )}

      {toastMessage && <div className="toast">{toastMessage}</div>}
    </div>
  );
}
