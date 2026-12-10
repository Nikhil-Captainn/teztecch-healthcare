import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  CalendarCheck,
  Stethoscope,
  Building2,
  FileBarChart2,
  ShieldCheck,
  PhoneCall,
  HeartPulse,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Clock,
  CheckCircle2,
  ArrowRight,
  Activity,
  MapPin,
  X,
  Zap,
  Video,
  Siren,
  Award,
  ClipboardList,
} from 'lucide-react';
import { BRAND_ASSETS, DOCTORS, HOSPITALS, SPECIALITIES } from '../data/mockData';

const HERO_SLIDES = [
  {
    id: 'slide-1',
    badge: '4 JCI & 33 NABH Accredited Centres of Excellence',
    titleTop: 'Healthcare for Good.',
    titleHighlight: 'Today. Tomorrow. Always.',
    desc: "Teztecch Healthcare brings together India's leading clinical specialists, robotic precision surgery, and compassionate multi-speciality care under one connected digital network.",
    image: BRAND_ASSETS.heroBanner,
    tag: 'Nagpur HQ & Pan-India',
  },
  {
    id: 'slide-2',
    badge: 'Next-Gen Robotic Surgery & Genomic Oncology',
    titleTop: 'Sub-Millimetre Precision.',
    titleHighlight: 'Faster Recovery Times.',
    desc: 'Experience minimally invasive robotic joint replacement, CAR-T immunotherapy, and advanced cardiac interventions with up to 40% shorter hospital stays.',
    image:
      'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1600&q=80',
    tag: 'Robotic Clinical Wing',
  },
  {
    id: 'slide-3',
    badge: '24x7 Green Corridor Cardiac & Stroke Units',
    titleTop: 'Every Second Counts.',
    titleHighlight: 'Rapid Emergency Response.',
    desc: 'GPS-tracked ACLS ambulances with live ECG telemetry stream patient vitals directly to our emergency physicians before you even arrive at the hospital doors.',
    image:
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=80',
    tag: '24x7 Trauma & ICU',
  },
];

const SEARCH_FILTERS = ['All', 'Doctors', 'Specialities', 'Hospitals', 'Procedures'];

const TRENDING_TAGS = ['Cardiac', 'Nagpur', 'Robotic', 'Kidney', 'Stroke', 'Oncology'];

const SYMPTOM_ROUTES = [
  {
    id: 'sym-heart',
    label: 'Chest Pain / Palpitations',
    speciality: 'Cardiac Sciences',
    urgency: 'Priority Evaluation',
    tip: 'ECG, Echo & Interventional Cardiology consult recommended.',
  },
  {
    id: 'sym-ortho',
    label: 'Knee / Joint Stiffness',
    speciality: 'Orthopaedics & Joint Care',
    urgency: 'OPD Consultation',
    tip: 'Digital X-Ray & Robotic Joint assessment available.',
  },
  {
    id: 'sym-neuro',
    label: 'Migraine / Numbness',
    speciality: 'Neurology & Neurosurgery',
    urgency: 'Specialist Review',
    tip: '24x7 Stroke & Neuro-diagnostics evaluation.',
  },
  {
    id: 'sym-kidney',
    label: 'Kidney Stone / Renal',
    speciality: 'Nephrology & Urology',
    urgency: 'OPD Consultation',
    tip: 'Laser RIRS & Nephrology lab panel available.',
  },
  {
    id: 'sym-lung',
    label: 'Breathing / Sleep Issues',
    speciality: 'Pulmonology & Critical Care',
    urgency: 'Respiratory Clinic',
    tip: 'PFT, Bronchoscopy & Sleep Study diagnostics.',
  },
  {
    id: 'sym-onco',
    label: 'Cancer Second Opinion',
    speciality: 'Oncology & Cancer Care',
    urgency: 'Tumour Board',
    tip: 'Multidisciplinary genomic & surgical oncology review.',
  },
];

const HEALTH_PACKAGES = [
  {
    id: 'pkg-basic',
    name: 'Teztecch Essential Wellness',
    badge: 'Most Popular',
    price: 1999,
    mrp: 3200,
    testsCount: '58 Parameters',
    category: 'General',
    highlights: [
      'Complete Blood Count (CBC) & ESR',
      'Fasting Blood Sugar & HbA1c',
      'Lipid Profile & Liver Function Test',
      'Kidney Function & Physician Consultation',
    ],
  },
  {
    id: 'pkg-cardiac',
    name: 'Executive Heart & Cardiac Shield',
    badge: 'Recommended 30+',
    price: 4499,
    mrp: 6800,
    testsCount: '74 Parameters',
    category: 'Cardiac',
    highlights: [
      '12-Lead ECG, 2D Echo & Treadmill Stress Test',
      'High-Sensitivity Troponin & Complete Lipid Panel',
      'Thyroid Profile (T3, T4, TSH) & Vitamin D/B12',
      'Senior Cardiologist Consultation',
    ],
  },
  {
    id: 'pkg-full',
    name: 'Master Full-Body Comprehensive',
    badge: 'Best Value',
    price: 6999,
    mrp: 10500,
    testsCount: '95+ Parameters',
    category: 'Full Body',
    highlights: [
      'Whole Abdomen Ultrasound & Digital Chest X-Ray',
      'Cardiac, Diabetic, Liver, Renal & Bone Markers',
      'Cancer Screening Markers & Iron Studies',
      'Dietician + Multi-Speciality Doctor Review',
    ],
  },
  {
    id: 'pkg-senior',
    name: 'Senior Citizen Care Platinum',
    badge: 'Age 60+',
    price: 5499,
    mrp: 8200,
    testsCount: '82 Parameters',
    category: 'Senior',
    highlights: [
      'Bone Mineral Density (DEXA) & Arthritis Panel',
      'Cardiac Echo, ECG & Neuropathy Screening',
      'Vitamin B12, D3, Calcium & Electrolytes',
      'Free Home Sample Collection Included',
    ],
  },
];

const TRUST_HIGHLIGHTS = [
  { icon: ShieldCheck, label: 'Cashless TPA & Insurance Desk' },
  { icon: Clock, label: '60-Min Digital NABL Lab Reports' },
  { icon: Award, label: 'NABH & JCI Accredited Protocols' },
  { icon: MapPin, label: 'Free Home Sample Collection' },
];

export default function Hero({
  onOpenBooking,
  onOpenPortal,
  onSelectSpeciality,
  onNavigate,
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Search state
  const [query, setQuery] = useState('');
  const [searchFilter, setSearchFilter] = useState('All');

  // Right console tabs: 'network' | 'symptoms' | 'callback'
  const [consoleTab, setConsoleTab] = useState('network');
  const [selectedSymptom, setSelectedSymptom] = useState(SYMPTOM_ROUTES[0]);
  const [callbackForm, setCallbackForm] = useState({
    name: '',
    phone: '',
    city: 'Nagpur',
  });
  const [callbackRef, setCallbackRef] = useState('');

  // Sub-page interactive overlays inside Hero
  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const [ambulanceRequested, setAmbulanceRequested] = useState(false);
  const [ambulanceForm, setAmbulanceForm] = useState({
    callerName: '',
    phone: '',
    location: 'Nagpur',
    emergencyType: 'Cardiac / Chest Pain',
  });

  const [packagesOpen, setPackagesOpen] = useState(false);
  const [pkgCategory, setPkgCategory] = useState('All');

  // Auto-advance hero banner
  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeSlide = HERO_SLIDES[slideIdx];

  const handleSectionJump = (sectionId) => {
    if (typeof onNavigate === 'function') {
      onNavigate(sectionId);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  // Rich categorized live search
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const docMatches =
      searchFilter === 'All' || searchFilter === 'Doctors'
        ? DOCTORS.filter(
            (d) =>
              d.name.toLowerCase().includes(q) ||
              d.speciality.toLowerCase().includes(q) ||
              d.hospital.toLowerCase().includes(q) ||
              d.designation.toLowerCase().includes(q)
          ).map((d) => ({
            type: 'Doctor',
            title: d.name,
            sub: `${d.speciality} • ${d.hospital}`,
            meta: `₹${d.fee}`,
            photo: d.photo,
            action: () =>
              onOpenBooking({
                doctor: d.name,
                speciality: d.speciality,
                hospital: d.hospital,
              }),
          }))
        : [];

    const specMatches =
      searchFilter === 'All' || searchFilter === 'Specialities'
        ? SPECIALITIES.filter(
            (s) =>
              s.name.toLowerCase().includes(q) || s.summary.toLowerCase().includes(q)
          ).map((s) => ({
            type: 'Speciality',
            title: s.name,
            sub: s.summary,
            meta: `${s.procedures.length} Procedures`,
            action: () => onSelectSpeciality(s),
          }))
        : [];

    const procMatches =
      searchFilter === 'All' || searchFilter === 'Procedures'
        ? SPECIALITIES.flatMap((s) =>
            s.procedures
              .filter((p) => p.toLowerCase().includes(q))
              .map((p) => ({
                type: 'Procedure',
                title: p,
                sub: `Department: ${s.name}`,
                meta: 'View Dept',
                action: () => onSelectSpeciality(s),
              }))
          )
        : [];

    const hospMatches =
      searchFilter === 'All' || searchFilter === 'Hospitals'
        ? HOSPITALS.filter(
            (h) =>
              h.name.toLowerCase().includes(q) ||
              h.city.toLowerCase().includes(q) ||
              h.region.toLowerCase().includes(q)
          ).map((h) => ({
            type: 'Hospital',
            title: h.name,
            sub: `${h.city} • ${h.accreditation}`,
            meta: h.beds,
            action: () => onOpenBooking({ hospital: h.name }),
          }))
        : [];

    return [...docMatches, ...specMatches, ...procMatches, ...hospMatches].slice(0, 7);
  }, [query, searchFilter, onOpenBooking, onSelectSpeciality]);

  const matchedSymptomDoctor = useMemo(() => {
    return (
      DOCTORS.find((d) => d.speciality === selectedSymptom.speciality) || DOCTORS[0]
    );
  }, [selectedSymptom]);

  const matchedSymptomSpec = useMemo(() => {
    return (
      SPECIALITIES.find((s) => s.name === selectedSymptom.speciality) || SPECIALITIES[0]
    );
  }, [selectedSymptom]);

  const visiblePackages =
    pkgCategory === 'All'
      ? HEALTH_PACKAGES
      : HEALTH_PACKAGES.filter((p) => p.category === pkgCategory);

  const handleCallbackSubmit = (e) => {
    e.preventDefault();
    if (!callbackForm.name.trim() || !callbackForm.phone.trim()) return;
    const refId = `TZ-CB-${Math.floor(1000 + Math.random() * 9000)}`;
    setCallbackRef(refId);
    setCallbackForm({ name: '', phone: '', city: 'Nagpur' });
  };

  const handleAmbulanceSubmit = (e) => {
    e.preventDefault();
    if (!ambulanceForm.callerName.trim() || !ambulanceForm.phone.trim()) return;
    setAmbulanceRequested(true);
  };

  return (
    <section id="top">
      {/* MAIN HERO BANNER WITH MULTI-SLIDE SHOWCASE */}
      <div
        className="hero hero-advanced hero-with-banner"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        style={{
          backgroundImage: `linear-gradient(108deg, rgba(0, 42, 41, 0.94) 0%, rgba(6, 78, 75, 0.84) 52%, rgba(0, 156, 149, 0.68) 100%), url("${activeSlide.image}")`,
        }}
      >
        <div className="container hero-grid hero-grid-advanced">
          {/* LEFT COLUMN: BRAND HEADLINE + SMART SEARCH */}
          <div className="hero-left-col">
            <div className="hero-top-pills">
              <div className="hero-badge">
                <ShieldCheck size={15} /> {activeSlide.badge}
              </div>
              <span className="hero-live-pill">
                <span className="live-dot" /> ER Wait Time: &lt; 6 mins
              </span>
            </div>

            <h1>
              {activeSlide.titleTop} <br />
              <span>{activeSlide.titleHighlight}</span>
            </h1>

            <p className="hero-desc">{activeSlide.desc}</p>

            {/* SEARCH CATEGORY FILTER PILLS */}
            <div className="hero-filter-tabs">
              {SEARCH_FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className={`hero-filter-pill ${
                    searchFilter === filter ? 'active' : ''
                  }`}
                  onClick={() => setSearchFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* GLOBAL SEARCH INPUT */}
            <div className="hero-search-box hero-search-advanced">
              <Search size={20} color="#009C95" style={{ marginLeft: 8, flexShrink: 0 }} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${
                  searchFilter === 'All'
                    ? 'doctors, specialities, procedures, Nagpur...'
                    : searchFilter.toLowerCase() + '...'
                }`}
              />
              {query && (
                <button
                  type="button"
                  className="hero-search-clear"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  if (results.length > 0) {
                    results[0].action();
                    setQuery('');
                  } else {
                    handleSectionJump('doctors');
                  }
                }}
              >
                Search
              </button>
            </div>

            {/* LIVE DROPDOWN RESULTS */}
            {results.length > 0 && (
              <div className="hero-search-results">
                {results.map((item, idx) => (
                  <div
                    key={`${item.type}-${idx}`}
                    className="search-result-item"
                    onClick={() => {
                      item.action();
                      setQuery('');
                    }}
                  >
                    <div className="search-result-left">
                      {item.photo && (
                        <img
                          src={item.photo}
                          alt={item.title}
                          className="search-doc-thumb"
                        />
                      )}
                      <div>
                        <div style={{ fontWeight: 600, color: 'var(--tez-deep)' }}>
                          {item.title}
                        </div>
                        <div style={{ fontSize: '0.8rem', opacity: 0.82 }}>
                          {item.sub}
                        </div>
                      </div>
                    </div>
                    <div className="search-result-right">
                      {item.meta && (
                        <span className="search-meta-price">{item.meta}</span>
                      )}
                      <span className="search-tag">{item.type}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TRENDING QUICK CHIPS */}
            <div className="hero-trending-row">
              <span className="trending-label">Trending:</span>
              {TRENDING_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className="trending-chip"
                  onClick={() => setQuery(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* SLIDE NAVIGATION CONTROLS */}
            <div className="hero-slider-controls">
              <div className="slider-dots">
                {HERO_SLIDES.map((s, index) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`slider-dot ${index === slideIdx ? 'active' : ''}`}
                    onClick={() => setSlideIdx(index)}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
              <span className="slider-tag-text">{activeSlide.tag}</span>
              <div className="slider-arrows">
                <button
                  type="button"
                  className="slider-arrow-btn"
                  onClick={() =>
                    setSlideIdx(
                      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                    )
                  }
                  aria-label="Previous slide"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="slider-arrow-btn"
                  onClick={() =>
                    setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)
                  }
                  aria-label="Next slide"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: 3-TAB INTERACTIVE SMART CARE CONSOLE */}
          <div className="hero-card hero-console">
            <div className="console-tabs">
              <button
                type="button"
                className={`console-tab ${consoleTab === 'network' ? 'active' : ''}`}
                onClick={() => setConsoleTab('network')}
              >
                <Activity size={14} /> Network
              </button>
              <button
                type="button"
                className={`console-tab ${consoleTab === 'symptoms' ? 'active' : ''}`}
                onClick={() => setConsoleTab('symptoms')}
              >
                <Sparkles size={14} /> Symptom Guide
              </button>
              <button
                type="button"
                className={`console-tab ${consoleTab === 'callback' ? 'active' : ''}`}
                onClick={() => {
                  setConsoleTab('callback');
                  setCallbackRef('');
                }}
              >
                <PhoneCall size={14} /> Quick Callback
              </button>
            </div>

            {/* TAB 1: NETWORK STATS */}
            {consoleTab === 'network' && (
              <div className="console-panel">
                <div className="console-panel-head">
                  <h3>Trusted Integrated Network</h3>
                  <span className="console-pill">24x7 Active</span>
                </div>
                <div className="hero-metrics">
                  <div className="metric-box">
                    <div className="metric-value">36+</div>
                    <div className="metric-label">Healthcare Facilities</div>
                  </div>
                  <div className="metric-box">
                    <div className="metric-value">6,150+</div>
                    <div className="metric-label">Operational Beds</div>
                  </div>
                  <div className="metric-box">
                    <div className="metric-value">400+</div>
                    <div className="metric-label">Diagnostics Labs</div>
                  </div>
                  <div className="metric-box">
                    <div className="metric-value">17,900+</div>
                    <div className="metric-label">Care Professionals</div>
                  </div>
                </div>
                <div className="console-cta-stack">
                  <button
                    type="button"
                    className="btn btn-yellow"
                    style={{ width: '100%' }}
                    onClick={() =>
                      onOpenBooking({ type: 'Cost Estimate & Second Opinion' })
                    }
                  >
                    Request Free Treatment Cost Estimate
                  </button>
                  <button
                    type="button"
                    className="btn console-ghost-btn"
                    style={{ width: '100%' }}
                    onClick={() =>
                      onOpenBooking({ type: 'Video Tele-Consultation' })
                    }
                  >
                    <Video size={16} /> Start Instant Video Consultation
                  </button>
                </div>
              </div>
            )}

            {/* TAB 2: SMART SYMPTOM ROUTER */}
            {consoleTab === 'symptoms' && (
              <div className="console-panel">
                <div className="console-panel-head">
                  <h3>Find the Right Department</h3>
                  <span className="console-pill">Smart Guide</span>
                </div>
                <div className="symptom-chips-grid">
                  {SYMPTOM_ROUTES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`symptom-chip ${
                        selectedSymptom.id === item.id ? 'active' : ''
                      }`}
                      onClick={() => setSelectedSymptom(item)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="symptom-result-box">
                  <div className="symptom-result-top">
                    <span className="symptom-dept">{selectedSymptom.speciality}</span>
                    <span className="symptom-urgency">{selectedSymptom.urgency}</span>
                  </div>
                  <p className="symptom-tip">{selectedSymptom.tip}</p>
                  <div className="symptom-doc-row">
                    <img
                      src={matchedSymptomDoctor.photo}
                      alt={matchedSymptomDoctor.name}
                      className="symptom-doc-img"
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="symptom-doc-name">
                        {matchedSymptomDoctor.name}
                      </div>
                      <div className="symptom-doc-sub">
                        {matchedSymptomDoctor.experience} • ₹{matchedSymptomDoctor.fee}
                      </div>
                    </div>
                  </div>
                  <div className="symptom-actions">
                    <button
                      type="button"
                      className="btn btn-yellow btn-sm"
                      style={{ flex: 1 }}
                      onClick={() =>
                        onOpenBooking({
                          doctor: matchedSymptomDoctor.name,
                          speciality: matchedSymptomDoctor.speciality,
                          hospital: matchedSymptomDoctor.hospital,
                        })
                      }
                    >
                      Book Specialist
                    </button>
                    <button
                      type="button"
                      className="btn console-ghost-btn btn-sm"
                      onClick={() => onSelectSpeciality(matchedSymptomSpec)}
                    >
                      Procedures
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: EXPRESS 15-MIN CALLBACK */}
            {consoleTab === 'callback' && (
              <div className="console-panel">
                <div className="console-panel-head">
                  <h3>15-Minute Care Callback</h3>
                  <span className="console-pill">Free Desk</span>
                </div>
                {callbackRef ? (
                  <div className="callback-success-box">
                    <CheckCircle2 size={36} color="#FFD43B" />
                    <h4>Callback Scheduled!</h4>
                    <p>
                      Reference <strong>{callbackRef}</strong> has been logged. Our
                      patient coordinator will call you within 15 minutes.
                    </p>
                    <button
                      type="button"
                      className="btn btn-yellow btn-sm"
                      onClick={() => setCallbackRef('')}
                    >
                      Submit Another Request
                    </button>
                  </div>
                ) : (
                  <form className="console-form" onSubmit={handleCallbackSubmit}>
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name *"
                      value={callbackForm.name}
                      onChange={(e) =>
                        setCallbackForm((p) => ({ ...p, name: e.target.value }))
                      }
                    />
                    <input
                      type="tel"
                      required
                      placeholder="10-Digit Mobile Number *"
                      value={callbackForm.phone}
                      onChange={(e) =>
                        setCallbackForm((p) => ({ ...p, phone: e.target.value }))
                      }
                    />
                    <select
                      value={callbackForm.city}
                      onChange={(e) =>
                        setCallbackForm((p) => ({ ...p, city: e.target.value }))
                      }
                    >
                      {HOSPITALS.map((h) => (
                        <option key={h.id} value={h.city}>
                          {h.city} – {h.name.split(',')[0]}
                        </option>
                      ))}
                    </select>
                    <button
                      type="submit"
                      className="btn btn-yellow"
                      style={{ width: '100%' }}
                    >
                      <PhoneCall size={16} /> Call Me in 15 Minutes
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* UPGRADED 8-CARD QUICK ACTION DOCK (4 UP, 4 DOWN) */}
      <div className="container quick-actions-wrap">
        <div className="quick-actions-grid quick-actions-eight">
          <button
            type="button"
            className="quick-action-card"
            onClick={() => onOpenBooking()}
          >
            <div className="qa-icon">
              <CalendarCheck size={24} />
            </div>
            <div>
              <div className="qa-title">Book Appointment</div>
              <div className="qa-sub">In-person OPD visits</div>
            </div>
          </button>

          <button
            type="button"
            className="quick-action-card"
            onClick={() => handleSectionJump('doctors')}
          >
            <div className="qa-icon">
              <Stethoscope size={24} />
            </div>
            <div>
              <div className="qa-title">Find a Doctor</div>
              <div className="qa-sub">Top clinical specialists</div>
            </div>
          </button>

          <button
            type="button"
            className="quick-action-card"
            onClick={() => setPackagesOpen(true)}
          >
            <div className="qa-icon">
              <ClipboardList size={24} />
            </div>
            <div>
              <div className="qa-title">Health Packages</div>
              <div className="qa-sub">Full-body from ₹1,999</div>
            </div>
          </button>

          <button
            type="button"
            className="quick-action-card qa-emergency-card"
            onClick={() => {
              setAmbulanceRequested(false);
              setEmergencyOpen(true);
            }}
          >
            <div className="qa-icon qa-icon-emergency">
              <Siren size={24} />
            </div>
            <div>
              <div className="qa-title">24x7 Emergency</div>
              <div className="qa-sub">ACLS Ambulance • 1066</div>
            </div>
          </button>

          <button
            type="button"
            className="quick-action-card"
            onClick={() =>
              onOpenBooking({ type: 'Video Tele-Consultation' })
            }
          >
            <div className="qa-icon">
              <Video size={24} />
            </div>
            <div>
              <div className="qa-title">Video Consult</div>
              <div className="qa-sub">Instant online doctor call</div>
            </div>
          </button>

          <button
            type="button"
            className="quick-action-card"
            onClick={() =>
              onOpenBooking({ type: 'Cost Estimate & Second Opinion' })
            }
          >
            <div className="qa-icon">
              <HeartPulse size={24} />
            </div>
            <div>
              <div className="qa-title">Second Opinion</div>
              <div className="qa-sub">Free treatment estimate</div>
            </div>
          </button>

          <button
            type="button"
            className="quick-action-card"
            onClick={() => handleSectionJump('hospitals')}
          >
            <div className="qa-icon">
              <Building2 size={24} />
            </div>
            <div>
              <div className="qa-title">Our Hospitals</div>
              <div className="qa-sub">6 Pan-India Hubs</div>
            </div>
          </button>

          <button
            type="button"
            className="quick-action-card"
            onClick={onOpenPortal}
          >
            <div className="qa-icon">
              <FileBarChart2 size={24} />
            </div>
            <div>
              <div className="qa-title">View Lab Reports</div>
              <div className="qa-sub">Bookings &amp; diagnostics</div>
            </div>
          </button>
        </div>

        {/* TRUST & CAPABILITY STRIP */}
        <div className="hero-trust-strip">
          {TRUST_HIGHLIGHTS.map((item) => {
            const IconComp = item.icon;
            return (
              <div key={item.label} className="trust-item">
                <IconComp size={16} />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* SUB-PAGE OVERLAY 1: 24x7 EMERGENCY & AMBULANCE HUB */}
      {emergencyOpen && (
        <div className="modal-backdrop" onClick={() => setEmergencyOpen(false)}>
          <div
            className="modal-box modal-box-wide"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header modal-header-emergency">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Siren size={22} color="#b91c1c" />
                <div>
                  <h3>24x7 Teztecch Emergency &amp; ACLS Ambulance Hub</h3>
                  <div style={{ fontSize: '0.8rem', opacity: 0.85 }}>
                    Direct Trauma, Cardiac &amp; Stroke Dispatch • Toll-Free 1066
                  </div>
                </div>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setEmergencyOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              <div className="emergency-grid">
                {/* LEFT: LIVE HELPLINES & STROKE GUIDE */}
                <div className="emergency-info-col">
                  <div className="emergency-hotline-card">
                    <span className="emergency-badge-red">Immediate Dispatch</span>
                    <h4>Nagpur HQ Emergency Desk</h4>
                    <div className="emergency-big-num">1066 / +91 712 274 0100</div>
                    <p style={{ fontSize: '0.84rem' }}>
                      GPS-enabled cardiac ambulances with defibrillator, ventilator &amp;
                      live ICU doctor telemetry.
                    </p>
                  </div>

                  <div className="fast-stroke-box">
                    <h4>
                      <Zap size={16} color="#009C95" /> Recognise Stroke — F.A.S.T.
                    </h4>
                    <ul>
                      <li>
                        <strong>F – Face:</strong> Uneven smile or drooping on one side
                      </li>
                      <li>
                        <strong>A – Arms:</strong> Weakness or numbness in one arm
                      </li>
                      <li>
                        <strong>S – Speech:</strong> Slurred or confused speech
                      </li>
                      <li>
                        <strong>T – Time:</strong> Call 1066 immediately within the Golden
                        Hour
                      </li>
                    </ul>
                  </div>
                </div>

                {/* RIGHT: DISPATCH AMBULANCE FORM */}
                <div className="emergency-form-col">
                  {ambulanceRequested ? (
                    <div className="dispatch-confirmed">
                      <CheckCircle2 size={40} color="#009C95" />
                      <h4>ACLS Ambulance Alert Triggered!</h4>
                      <p>
                        Nearest emergency unit for <strong>{ambulanceForm.location}</strong>{' '}
                        ({ambulanceForm.emergencyType}) has been notified. Our trauma
                        coordinator is calling <strong>{ambulanceForm.phone}</strong> now.
                      </p>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => setEmergencyOpen(false)}
                      >
                        Done
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleAmbulanceSubmit}>
                      <h4 style={{ marginBottom: 12 }}>Request Immediate Ambulance</h4>
                      <div className="form-group">
                        <label>Caller Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="Full name"
                          value={ambulanceForm.callerName}
                          onChange={(e) =>
                            setAmbulanceForm((p) => ({ ...p, callerName: e.target.value }))
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label>Contact Mobile *</label>
                        <input
                          type="tel"
                          required
                          placeholder="10-digit active number"
                          value={ambulanceForm.phone}
                          onChange={(e) =>
                            setAmbulanceForm((p) => ({ ...p, phone: e.target.value }))
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label>City / Nearest Hub</label>
                        <select
                          value={ambulanceForm.location}
                          onChange={(e) =>
                            setAmbulanceForm((p) => ({ ...p, location: e.target.value }))
                          }
                        >
                          {HOSPITALS.map((h) => (
                            <option key={h.id} value={h.city}>
                              {h.city} – {h.name.split(',')[0]}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Emergency Type</label>
                        <select
                          value={ambulanceForm.emergencyType}
                          onChange={(e) =>
                            setAmbulanceForm((p) => ({
                              ...p,
                              emergencyType: e.target.value,
                            }))
                          }
                        >
                          <option value="Cardiac / Chest Pain">Cardiac / Chest Pain</option>
                          <option value="Stroke / Neurological">Stroke / Neurological</option>
                          <option value="Accident / Trauma">Accident / Trauma</option>
                          <option value="Respiratory / ICU Transfer">
                            Respiratory / ICU Transfer
                          </option>
                        </select>
                      </div>
                      <button
                        type="submit"
                        className="btn btn-primary"
                        style={{ width: '100%' }}
                      >
                        <Siren size={16} /> Dispatch Ambulance Alert
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-PAGE OVERLAY 2: PREVENTIVE HEALTH CHECKUP PACKAGES */}
      {packagesOpen && (
        <div className="modal-backdrop" onClick={() => setPackagesOpen(false)}>
          <div
            className="modal-box modal-box-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h3>Teztecch Preventive Health Checkup Packages</h3>
                <div style={{ fontSize: '0.82rem', opacity: 0.82 }}>
                  NABL-Accredited Diagnostics • Free Home Sample Collection &amp; Doctor
                  Review
                </div>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setPackagesOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              <div className="tabs-row" style={{ marginBottom: 20 }}>
                {['All', 'General', 'Cardiac', 'Full Body', 'Senior'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`tab-btn ${pkgCategory === cat ? 'active' : ''}`}
                    onClick={() => setPkgCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="packages-grid">
                {visiblePackages.map((pkg) => (
                  <div key={pkg.id} className="package-card">
                    <div>
                      <div className="package-top">
                        <span className="package-badge">{pkg.badge}</span>
                        <span className="package-tests">{pkg.testsCount}</span>
                      </div>
                      <h4 style={{ fontSize: '1.08rem', margin: '10px 0 8px' }}>
                        {pkg.name}
                      </h4>
                      <div className="package-price-row">
                        <span className="package-price">
                          ₹{pkg.price.toLocaleString('en-IN')}
                        </span>
                        <span className="package-mrp">
                          ₹{pkg.mrp.toLocaleString('en-IN')}
                        </span>
                        <span className="package-save">
                          Save{' '}
                          {Math.round(((pkg.mrp - pkg.price) / pkg.mrp) * 100)}%
                        </span>
                      </div>
                      <ul className="package-list">
                        {pkg.highlights.map((h) => (
                          <li key={h}>
                            <CheckCircle2 size={14} color="#009C95" /> <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      style={{ width: '100%' }}
                      onClick={() => {
                        setPackagesOpen(false);
                        onOpenBooking({
                          type: `Health Package: ${pkg.name} (₹${pkg.price})`,
                        });
                      }}
                    >
                      Book Package <ArrowRight size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}