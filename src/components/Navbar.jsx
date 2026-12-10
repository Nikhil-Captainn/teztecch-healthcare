import React, { useState } from 'react';
import { PhoneCall, MapPin, FileText, CalendarPlus, Menu, X, Sun, Moon } from 'lucide-react';
import { BRAND_ASSETS } from '../data/mockData';

function TeztecchLogoMark() {
  if (BRAND_ASSETS.logoUrl) {
    return <img src={BRAND_ASSETS.logoUrl} alt="Teztecch Healthcare Logo" />;
  }
  return (
    <svg
      width="44"
      height="42"
      viewBox="0 0 250 234"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Teztecch Logo"
    >
      <rect x="8" y="8" width="234" height="218" rx="44" fill="#009C95" />
      <path
        d="M62 74H188V104H141V178H109V104H62V74Z"
        fill="#FFFFFF"
      />
      <circle cx="182" cy="162" r="22" fill="#FFD43B" />
      <path
        d="M174 162H190M182 154V170"
        stroke="#003B3A"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Navbar({ onOpenBooking, onOpenPortal, bookingCount, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-left">
            <span className="emergency-pill">
              <PhoneCall size={14} /> 24x7 Emergency: 1066 / +91 712 274 0100
            </span>
            <span className="top-bar-item">
              <MapPin size={14} /> Nagpur HQ &amp; 36+ Pan-India Facilities
            </span>
          </div>
          <div className="top-bar-right">
            <a href="#hospitals" className="top-bar-item">
              International Patients
            </a>
            <button
              type="button"
              onClick={onOpenPortal}
              className="top-bar-item"
              style={{ background: 'transparent', fontWeight: 600 }}
            >
              <FileText size={14} /> Patient Portal ({bookingCount})
            </button>
          </div>
        </div>
      </div>

      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#top" className="brand-logo">
            <TeztecchLogoMark />
            <div className="brand-text">
              <span className="brand-title">TEZTECCH</span>
              <span className="brand-subtitle">Healthcare</span>
            </div>
          </a>

          <ul className="nav-links">
            <li><a href="#specialities">Specialities</a></li>
            <li><a href="#doctors">Find a Doctor</a></li>
            <li><a href="#hospitals">Hospitals</a></li>
            <li><a href="#news">News &amp; Blogs</a></li>
            <li><a href="#stories">Patient Care</a></li>
          </ul>

          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={onToggleTheme}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle Light and Dark Mode"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={onOpenPortal}
            >
              <FileText size={16} /> View Reports
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onOpenBooking()}
            >
              <CalendarPlus size={16} /> Book Appointment
            </button>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mobile-drawer">
            <a href="#specialities" onClick={() => setMenuOpen(false)}>Specialities</a>
            <a href="#doctors" onClick={() => setMenuOpen(false)}>Find a Doctor</a>
            <a href="#hospitals" onClick={() => setMenuOpen(false)}>Hospitals</a>
            <a href="#news" onClick={() => setMenuOpen(false)}>News &amp; Blogs</a>
            <a href="#stories" onClick={() => setMenuOpen(false)}>Patient Care</a>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                setMenuOpen(false);
                onOpenPortal();
              }}
            >
              Patient Portal &amp; Reports
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                onToggleTheme();
                setMenuOpen(false);
              }}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}{' '}
              {theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            </button>
          </div>
        )}
      </header>
    </>
  );
}
