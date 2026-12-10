import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Send,
  Siren,
  CalendarPlus,
  FileText,
  ArrowUp,
  ExternalLink,
  Copy,
  Check,
  ShieldCheck,
  Award,
  Clock,
  X,
  CheckCircle2,
} from 'lucide-react';
import { BRAND_ASSETS, ECOSYSTEM_LOGOS, HOSPITALS } from '../data/mockData';
import { subscribeNewsletter } from '../services/backendService';

const ECOSYSTEM_URLS = {
  'eco-1': 'https://teztecchinternshala.com/',
  'eco-2': 'https://teztecchshoots.com/',
  'eco-3': 'https://teztecchnews.com/',
  'eco-4': 'https://teztecchutkarsh.com/',
  'eco-5': 'https://teztecch.com/',
  'eco-6': 'https://teztecch.com/',
};

const LEGAL_DOCS = {
  privacy: {
    title: 'Patient Privacy & Data Protection',
    body: 'Teztecch Healthcare follows strict clinical confidentiality and ABDM/ABHA digital health standards. Patient records, lab biomarkers, and appointment history remain encrypted and accessible only to authorised caregivers and the patient.',
  },
  rights: {
    title: 'Patient Rights & Responsibilities',
    body: 'Every patient has the right to transparent itemised cost estimates prior to admission, informed clinical consent, second-opinion access, dignified care across all 36+ facilities, and timely digital copies of all NABL lab reports and discharge summaries.',
  },
  tpa: {
    title: 'Cashless TPA & Insurance Empanelment',
    body: 'All major Indian TPAs, corporate health plans, CGHS, and ECHS panels are supported through our 24x7 Pre-Authorisation Desk. Carry your valid policy card, government photo ID, and UHID during admission.',
  },
};

export default function Footer({ onShowToast, onOpenBooking, onOpenPortal }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [activeHubId, setActiveHubId] = useState(HOSPITALS[0].id);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [activeLegalKey, setActiveLegalKey] = useState(null);

  const selectedHub =
    HOSPITALS.find((h) => h.id === activeHubId) || HOSPITALS[0];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    subscribeNewsletter(email.trim());
    setEmail('');
    setSubscribed(true);
    if (typeof onShowToast === 'function') {
      onShowToast('Subscribed to Teztecch Healthcare wellness updates!');
    }
    setTimeout(() => setSubscribed(false), 4500);
  };

  const handleCopyHelpline = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(selectedHub.phone).catch(() => {});
    }
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer footer-advanced">
      <div className="container">
        {/* PRE-FOOTER 24x7 EMERGENCY & QUICK ACTION BAR */}
        <div className="footer-cta-banner">
          <div className="footer-cta-left">
            <span className="footer-emergency-tag">
              <Siren size={14} /> 24x7 Cardiac, Stroke &amp; Trauma Response
            </span>
            <h3>Need Urgent Medical Assistance or a Specialist Slot?</h3>
            <p>
              Call our 24x7 toll-free ambulance line <strong>1066</strong> or Nagpur HQ{' '}
              <strong>+91 712 274 0100</strong> for immediate triage.
            </p>
          </div>
          <div className="footer-cta-actions">
            <button
              type="button"
              className="btn btn-yellow btn-sm"
              onClick={() => {
                if (typeof onOpenBooking === 'function') {
                  onOpenBooking();
                } else {
                  document.getElementById('doctors')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              <CalendarPlus size={15} /> Book Appointment
            </button>
            <button
              type="button"
              className="btn footer-ghost-btn btn-sm"
              onClick={() => {
                if (typeof onOpenPortal === 'function') {
                  onOpenPortal();
                } else {
                  scrollToTop();
                }
              }}
            >
              <FileText size={15} /> Patient Portal
            </button>
          </div>
        </div>

        {/* MAIN 4-COLUMN FOOTER GRID */}
        <div className="footer-grid">
          {/* COL 1: BRAND + INTERACTIVE CITY HUB SWITCHER */}
          <div>
            <img
              src={BRAND_ASSETS.darkLogo}
              alt="Teztecch Healthcare"
              className="footer-brand-logo"
            />
            <p style={{ marginBottom: 14 }}>
              An integrated multi-speciality healthcare network uniting clinical
              excellence, robotic precision, and compassionate digital care across India.
            </p>

            {/* Accreditation Badges */}
            <div className="footer-accred-row">
              <span>
                <ShieldCheck size={13} /> 4 JCI Accredited
              </span>
              <span>
                <Award size={13} /> 33 NABH Units
              </span>
            </div>

            {/* Interactive City Hub Selector */}
            <div className="footer-hub-switcher">
              {HOSPITALS.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  className={`footer-hub-pill ${
                    activeHubId === h.id ? 'active' : ''
                  }`}
                  onClick={() => setActiveHubId(h.id)}
                >
                  {h.city}
                </button>
              ))}
            </div>

            <div className="footer-contact-card">
              <div className="footer-contact-row">
                <MapPin size={15} color="#20B8AE" />
                <span>
                  {selectedHub.id === 'nagpur-hq'
                    ? 'Plot 1/A/K, Beside Gajanan Primary School, Ayodhya Nagar, Nagpur – 440024'
                    : selectedHub.address}
                </span>
              </div>
              <div className="footer-contact-row">
                <Phone size={15} color="#20B8AE" />
                <span>{selectedHub.phone} (24x7 Helpline)</span>
                <button
                  type="button"
                  className="footer-copy-mini"
                  onClick={handleCopyHelpline}
                  title="Copy helpline"
                >
                  {copiedPhone ? <Check size={12} /> : <Copy size={12} />}
                </button>
              </div>
              <div className="footer-contact-row">
                <Mail size={15} color="#20B8AE" />
                <span>care@teztecch.com</span>
              </div>
            </div>
          </div>

          {/* COL 2: PATIENT CARE */}
          <div>
            <h4>Patient Care</h4>
            <ul>
              <li><a href="#doctors">Find a Specialist Doctor</a></li>
              <li><a href="#specialities">Medical Specialities</a></li>
              <li><a href="#hospitals">Our Hospitals &amp; 3D Maps</a></li>
              <li><a href="#news">Live Health News &amp; Blogs</a></li>
              <li><a href="#stories">Stories of Trust &amp; Healing</a></li>
              <li>
                <button
                  type="button"
                  className="footer-text-link"
                  onClick={() => setActiveLegalKey('tpa')}
                >
                  Cashless TPA &amp; Insurance
                </button>
              </li>
            </ul>
          </div>

          {/* COL 3: CENTRES OF EXCELLENCE */}
          <div>
            <h4>Centres of Excellence</h4>
            <ul>
              <li><a href="#specialities">Cardiac Sciences &amp; CTVS</a></li>
              <li><a href="#specialities">Oncology &amp; BMT Care</a></li>
              <li><a href="#specialities">Neurology &amp; Stroke Unit</a></li>
              <li><a href="#specialities">Robotic Orthopaedics</a></li>
              <li><a href="#specialities">Nephrology &amp; Transplant</a></li>
              <li><a href="#specialities">Pulmonology &amp; Sleep Lab</a></li>
            </ul>
          </div>

          {/* COL 4: STAY INFORMED + TIMINGS */}
          <div>
            <h4>Stay Informed</h4>
            <p style={{ marginBottom: 12 }}>
              Get weekly preventive health guides, vaccination drives, and Teztecch
              clinical announcements.
            </p>
            <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: 8 }}>
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="footer-email-input"
              />
              <button
                type="submit"
                className="btn btn-yellow btn-sm"
                aria-label="Subscribe"
              >
                <Send size={15} />
              </button>
            </form>
            {subscribed && (
              <div className="footer-sub-ok">
                <CheckCircle2 size={14} /> Subscribed! Thank you.
              </div>
            )}

            <div className="footer-hours-box">
              <div className="footer-hours-title">
                <Clock size={14} color="#FFD43B" /> Operating Hours
              </div>
              <div>OPD Consultations: Mon – Sat, 09:00 AM – 07:00 PM</div>
              <div>Emergency, ICU &amp; Pharmacy: Open 24 × 7</div>
            </div>
          </div>
        </div>

        {/* CLICKABLE TEZTECCH ECOSYSTEM STRIP */}
        <div className="ecosystem-strip">
          <div className="ecosystem-header-row">
            <div className="ecosystem-label" style={{ marginBottom: 0 }}>
              Part of the Teztecch Ecosystem
            </div>
            <a
              href="https://teztecch.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="ecosystem-main-link"
            >
              Visit teztecch.com <ExternalLink size={12} />
            </a>
          </div>
          <div className="ecosystem-logos-grid">
            {ECOSYSTEM_LOGOS.map((brand) => (
              <a
                key={brand.id}
                href={ECOSYSTEM_URLS[brand.id] || 'https://teztecch.com/'}
                target="_blank"
                rel="noopener noreferrer"
                className="ecosystem-logo-pill ecosystem-logo-link"
                title={`Visit ${brand.name}`}
              >
                <img src={brand.img} alt={brand.name} loading="lazy" />
              </a>
            ))}
          </div>
        </div>

        {/* BOTTOM LEGAL & BACK-TO-TOP BAR */}
        <div className="footer-bottom">
          <span>© 2026 Teztecch Healthcare Solutions. All Rights Reserved.</span>

          <div className="footer-legal-links">
            <button
              type="button"
              className="footer-text-link"
              onClick={() => setActiveLegalKey('privacy')}
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button
              type="button"
              className="footer-text-link"
              onClick={() => setActiveLegalKey('rights')}
            >
              Patient Rights
            </button>
            <span>•</span>
            <button
              type="button"
              className="footer-text-link"
              onClick={() => setActiveLegalKey('tpa')}
            >
              TPA &amp; Insurance
            </button>
          </div>

          <button
            type="button"
            className="footer-top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            Back to Top <ArrowUp size={14} />
          </button>
        </div>
      </div>

      {/* BUILT-IN LEGAL & TPA INFO MODAL */}
      {activeLegalKey && LEGAL_DOCS[activeLegalKey] && (
        <div
          className="modal-backdrop"
          onClick={() => setActiveLegalKey(null)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{LEGAL_DOCS[activeLegalKey].title}</h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setActiveLegalKey(null)}
              >
                <X size={18} />
              </button>
            </div>
            <div className="modal-body">
              <p style={{ lineHeight: 1.75, marginBottom: 18 }}>
                {LEGAL_DOCS[activeLegalKey].body}
              </p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setActiveLegalKey(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}