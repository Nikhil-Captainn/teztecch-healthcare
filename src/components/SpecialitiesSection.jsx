import React, { useMemo, useState } from 'react';
import {
  HeartPulse,
  Ribbon,
  Brain,
  Bone,
  Activity,
  Droplets,
  Wind,
  Baby,
  ArrowRight,
  Search,
  X,
  CheckCircle2,
  CalendarPlus,
  Sparkles,
  ShieldCheck,
  Clock,
  Award,
  Building2,
  Stethoscope,
  Scale,
  ChevronDown,
  ChevronUp,
  Cpu,
  PhoneCall,
} from 'lucide-react';
import { DOCTORS, HOSPITALS, SPECIALITIES } from '../data/mockData';

const ICON_MAP = {
  HeartPulse,
  Ribbon,
  Brain,
  Bone,
  Activity,
  Droplets,
  Wind,
  Baby,
};

// Rich clinical metadata mapped cleanly to your existing 8 specialities
const SPECIALITY_META = {
  cardiac: {
    category: 'Surgical & Robotic',
    badge: '24x7 Cath Lab',
    successRate: '99.2% Clinical Outcomes',
    casesPerYear: '14,500+ Procedures / Yr',
    avgStay: '3 – 5 Days',
    robotic: 'Yes (Robotic CTVS & Hybrid Cath)',
    emergency24x7: 'Yes (Door-to-Balloon < 45 mins)',
    banner:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80',
    technology: [
      '3D Intravascular Ultrasound (IVUS) & OCT Imaging',
      'Hybrid Modular Cardiac Operating Suites',
      'ECMO & Left Ventricular Assist Device (LVAD) Support',
    ],
    conditions: [
      'Coronary Artery Disease',
      'Heart Valve Disorders',
      'Arrhythmia & Heart Failure',
      'Congenital Heart Defects',
    ],
    procedureDetails: [
      { stay: '2–3 Days', recovery: '1–2 Weeks', cost: '₹1.6L – ₹3.2L' },
      { stay: '6–8 Days', recovery: '4–6 Weeks', cost: '₹4.2L – ₹6.8L' },
      { stay: '4–6 Days', recovery: '3–4 Weeks', cost: '₹3.5L – ₹5.8L' },
      { stay: '2 Days', recovery: '1 Week', cost: '₹1.8L – ₹3.5L' },
    ],
    faqs: [
      {
        q: 'Is cashless TPA & corporate insurance accepted for cardiac procedures?',
        a: 'Yes. All major Indian TPAs, CGHS/ECHS panels, and corporate health policies are supported with a dedicated pre-authorisation desk.',
      },
      {
        q: 'How quickly can I get an ECG and cardiologist review?',
        a: 'OPD cardiac screening (ECG + 2D Echo) is completed within 45 minutes; emergency chest pain cases receive immediate triage under 5 minutes.',
      },
    ],
  },
  oncology: {
    category: 'Surgical & Robotic',
    badge: 'Tumour Board',
    successRate: 'Precision Genomic Care',
    casesPerYear: '9,200+ Cases / Yr',
    avgStay: '2 – 6 Days',
    robotic: 'Yes (Da Vinci Robotic Oncosurgery)',
    emergency24x7: 'Yes (24x7 Oncology ICU)',
    banner:
      'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=80',
    technology: [
      'Next-Gen Genomic Sequencing & Molecular Profiling',
      'TrueBeam STx Image-Guided Radiotherapy',
      'Dedicated Bone Marrow Transplant (BMT) HEPA Suites',
    ],
    conditions: [
      'Breast & Gynaecologic Cancers',
      'Blood Cancers & Lymphomas',
      'GI & Thoracic Oncology',
      'Head & Neck Tumours',
    ],
    procedureDetails: [
      { stay: '10–14 Days', recovery: '4–8 Weeks', cost: '₹35L – ₹48L' },
      { stay: '7–10 Days', recovery: '4–6 Weeks', cost: '₹4.5L – ₹7.5L' },
      { stay: '3–5 Days', recovery: '2–3 Weeks', cost: '₹3.2L – ₹5.5L' },
      { stay: 'Day Care', recovery: '24–48 Hours', cost: '₹1.2L – ₹2.6L / Cycle' },
    ],
    faqs: [
      {
        q: 'Can I request a multi-doctor Tumour Board second opinion online?',
        a: 'Yes. Upload your biopsy and PET-CT summary during booking to receive a combined medical, surgical, and radiation oncology plan within 48 hours.',
      },
      {
        q: 'Are day-care chemotherapy lounges available?',
        a: 'Yes, private infection-controlled day-care chemo suites let patients return home the same evening.',
      },
    ],
  },
  neurology: {
    category: 'Organ & Critical Care',
    badge: '24x7 Stroke Unit',
    successRate: '98.6% Neuro Safety',
    casesPerYear: '11,000+ Consults / Yr',
    avgStay: '3 – 6 Days',
    robotic: 'Yes (Neuro-Navigation & Spine Robotics)',
    emergency24x7: 'Yes (Golden Hour Stroke Protocol)',
    banner:
      'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=1200&q=80',
    technology: [
      '3-Tesla Silent MRI & Functional Brain Mapping',
      'Intra-Operative Neuro-Monitoring (IONM)',
      'Bi-Plane Neuro-Cath Lab for Mechanical Thrombectomy',
    ],
    conditions: [
      'Acute Ischaemic Stroke',
      'Parkinson’s & Movement Disorders',
      'Brain Tumours & Aneurysms',
      'Slip Disc & Spinal Stenosis',
    ],
    procedureDetails: [
      { stay: 'Day Care', recovery: '2–3 Days', cost: '₹2.8L – ₹4.5L' },
      { stay: '4–5 Days', recovery: '3–4 Weeks', cost: '₹8.5L – ₹12L' },
      { stay: '3–4 Days', recovery: '2 Weeks', cost: '₹3.8L – ₹6.2L' },
      { stay: '2–3 Days', recovery: '2–3 Weeks', cost: '₹1.8L – ₹3.2L' },
    ],
    faqs: [
      {
        q: 'What is the Golden Hour window for brain stroke treatment?',
        a: 'Reaching our 24x7 Stroke Unit within 4.5 hours of symptom onset allows clot-busting thrombolysis or mechanical thrombectomy with high recovery odds.',
      },
      {
        q: 'Do you offer minimally invasive stitch-less spine surgery?',
        a: 'Yes, keyhole endoscopic spine decompression allows most patients to walk within 12–24 hours.',
      },
    ],
  },
  orthopaedics: {
    category: 'Surgical & Robotic',
    badge: 'Robotic Joint Suite',
    successRate: '99.5% Implant Accuracy',
    casesPerYear: '8,400+ Surgeries / Yr',
    avgStay: '2 – 4 Days',
    robotic: 'Yes (Sub-Millimetre Robotic Knee & Hip)',
    emergency24x7: 'Yes (Level-1 Trauma Centre)',
    banner:
      'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=1200&q=80',
    technology: [
      'CT-Guided Robotic Arm Joint Replacement System',
      '4K High-Definition Sports Arthroscopy Towers',
      'In-House Post-Op Robotic Physiotherapy Rehab',
    ],
    conditions: [
      'Severe Knee & Hip Osteoarthritis',
      'ACL / Meniscus Sports Tears',
      'Complex Trauma & Fractures',
      'Shoulder Rotator Cuff Injuries',
    ],
    procedureDetails: [
      { stay: '3–4 Days', recovery: '2–4 Weeks', cost: '₹2.2L – ₹3.6L' },
      { stay: '3–4 Days', recovery: '3–5 Weeks', cost: '₹2.6L – ₹4.2L' },
      { stay: '1–2 Days', recovery: '4–6 Weeks', cost: '₹1.1L – ₹1.9L' },
      { stay: '2 Days', recovery: '3 Weeks', cost: '₹95,000 – ₹1.8L' },
    ],
    faqs: [
      {
        q: 'When can patients walk after robotic knee replacement?',
        a: 'Most patients take their first supported steps within 6 to 12 hours of surgery under physiotherapy guidance.',
      },
      {
        q: 'Does robotic surgery reduce blood loss and pain?',
        a: 'Yes. Bone cuts are accurate to 0.5 mm, preserving surrounding ligaments and reducing post-op swelling.',
      },
    ],
  },
  gastro: {
    category: 'Organ & Critical Care',
    badge: 'Liver & GI Centre',
    successRate: '98.8% Endoscopy Safety',
    casesPerYear: '12,300+ Procedures / Yr',
    avgStay: '1 – 5 Days',
    robotic: 'Yes (Robotic Bariatric & HPB Surgery)',
    emergency24x7: 'Yes (24x7 GI Bleed Endoscopy)',
    banner:
      'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=1200&q=80',
    technology: [
      'FibroScan Non-Invasive Liver Elastography',
      'AI-Assisted High-Definition Video Endoscopy',
      'Dedicated Hepatobiliary & Liver Transplant ICU',
    ],
    conditions: [
      'Fatty Liver & Cirrhosis',
      'Gallstones & Pancreatitis',
      'Acid Reflux, IBD & Ulcers',
      'Morbid Obesity & Metabolic Syndrome',
    ],
    procedureDetails: [
      { stay: '12–16 Days', recovery: '6–8 Weeks', cost: '₹18L – ₹25L' },
      { stay: 'Day Care', recovery: '24 Hours', cost: '₹35,000 – ₹75,000' },
      { stay: '1–2 Days', recovery: '7–10 Days', cost: '₹65,000 – ₹1.2L' },
      { stay: '2–3 Days', recovery: '2 Weeks', cost: '₹2.5L – ₹4.2L' },
    ],
    faqs: [
      {
        q: 'Is painless sedation available for endoscopy and colonoscopy?',
        a: 'Yes, short-acting conscious sedation supervised by an anaesthetist ensures a completely painless 15-minute procedure.',
      },
      {
        q: 'Do I need fasting before an upper GI endoscopy or FibroScan?',
        a: 'Yes, 6–8 hours of overnight fasting is recommended before endoscopy or FibroScan evaluations.',
      },
    ],
  },
  nephrology: {
    category: 'Organ & Critical Care',
    badge: 'Transplant & Laser',
    successRate: '99.1% Graft Survival',
    casesPerYear: '10,400+ Sessions / Yr',
    avgStay: '1 – 5 Days',
    robotic: 'Yes (Robotic Urology & Prostate Suite)',
    emergency24x7: 'Yes (24x7 Haemodialysis & CRRT)',
    banner:
      'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1200&q=80',
    technology: [
      '100W Holmium Laser for Stitch-Less Stone Dusting',
      'Ultra-Pure Water Reverse Osmosis Dialysis Suites',
      'ABO-Incompatible Kidney Transplant Programme',
    ],
    conditions: [
      'Chronic Kidney Disease (CKD)',
      'Kidney & Ureteric Stones',
      'Enlarged Prostate (BPH)',
      'Hypertensive Nephropathy',
    ],
    procedureDetails: [
      { stay: '7–10 Days', recovery: '4–6 Weeks', cost: '₹6.5L – ₹11L' },
      { stay: 'Day Care', recovery: '3–5 Days', cost: '₹1.8L – ₹2.8L' },
      { stay: '1 Day', recovery: '3–5 Days', cost: '₹75,000 – ₹1.4L' },
      { stay: '2–3 Days', recovery: '2 Weeks', cost: '₹3.2L – ₹5.0L' },
    ],
    faqs: [
      {
        q: 'Does RIRS laser kidney stone removal require any external cut?',
        a: 'No. RIRS uses a flexible micro-scope through the natural urinary passage to dust stones with zero external stitches.',
      },
      {
        q: 'Are weekend and night dialysis slots available?',
        a: 'Yes, our haemodialysis units run 3 shifts daily plus 24x7 emergency bedside ICU dialysis.',
      },
    ],
  },
  pulmonology: {
    category: 'Diagnostics & Family',
    badge: 'Sleep & Lung Lab',
    successRate: '98.4% ICU Recovery',
    casesPerYear: '7,600+ Diagnostics / Yr',
    avgStay: '1 – 4 Days',
    robotic: 'EBUS Video Bronchoscopy & Cryotherapy',
    emergency24x7: 'Yes (24x7 Respiratory & ECMO ICU)',
    banner:
      'https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1200&q=80',
    technology: [
      'Endobronchial Ultrasound (EBUS) Suite',
      'Level-1 Polysomnography Sleep Apnoea Lab',
      'Negative-Pressure Isolation Respiratory ICUs',
    ],
    conditions: [
      'Asthma, COPD & Chronic Cough',
      'Obstructive Sleep Apnoea',
      'Interstitial Lung Disease (ILD)',
      'Post-Infection Lung Fibrosis',
    ],
    procedureDetails: [
      { stay: 'Day Care', recovery: '24 Hours', cost: '₹28,000 – ₹55,000' },
      { stay: 'ICU Protocol', recovery: 'Case Based', cost: '₹4.5L – ₹9.5L' },
      { stay: '2 Days', recovery: '1 Week', cost: '₹1.1L – ₹1.9L' },
      { stay: '1 Night', recovery: 'Immediate', cost: '₹12,000 – ₹22,000' },
    ],
    faqs: [
      {
        q: 'Can I book a Sleep Apnoea study at home?',
        a: 'Yes. We provide both in-hospital Level-1 sleep labs and portable home sleep study kits delivered to your doorstep.',
      },
      {
        q: 'How long does a Pulmonary Function Test (PFT) take?',
        a: 'A full spirometry and diffusion lung test takes roughly 25 minutes with instant specialist interpretation.',
      },
    ],
  },
  paediatrics: {
    category: 'Diagnostics & Family',
    badge: 'Level-III NICU',
    successRate: '99.4% Neonatal Survival',
    casesPerYear: '15,000+ Child Visits / Yr',
    avgStay: '1 – 3 Days',
    robotic: 'Minimally Invasive Paediatric Laparoscopy',
    emergency24x7: 'Yes (24x7 Paediatric ER & PICU)',
    banner:
      'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=1200&q=80',
    technology: [
      'Level-III Neonatal Intensive Care with High-Frequency Ventilators',
      'Painless Vaccination & Digital Growth Milestone Tracker',
      'Child-Friendly Dedicated Paediatric Diagnostics Wing',
    ],
    conditions: [
      'Premature Newborn Care',
      'Childhood Asthma & Allergies',
      'Paediatric Infections & Fevers',
      'Growth & Developmental Screening',
    ],
    procedureDetails: [
      { stay: 'Case Based', recovery: 'Monitored', cost: '₹18,000 – ₹35,000 / Day' },
      { stay: '1–2 Days', recovery: '1 Week', cost: '₹55,000 – ₹1.2L' },
      { stay: 'OPD Visit', recovery: 'Immediate', cost: '₹1,200 – ₹6,500' },
      { stay: 'OPD Visit', recovery: 'Immediate', cost: '₹2,500 – ₹8,500' },
    ],
    faqs: [
      {
        q: 'Are painless vaccines available for infants and toddlers?',
        a: 'Yes. WHO-approved combination painless vaccines are stocked in cold-chain monitored pharmacies across all hubs.',
      },
      {
        q: 'Is a paediatrician available at night for high fever emergencies?',
        a: 'Yes, 24x7 paediatric emergency specialists are on duty round the clock.',
      },
    ],
  },
};

const CATEGORIES = [
  'All Centres',
  'Surgical & Robotic',
  'Organ & Critical Care',
  'Diagnostics & Family',
];

const FLAGSHIP_PROCEDURES = [
  { label: 'Robotic Knee Replacement', specId: 'orthopaedics' },
  { label: 'CAR-T Cell Therapy', specId: 'oncology' },
  { label: 'Coronary Angioplasty', specId: 'cardiac' },
  { label: 'Gamma Knife Surgery', specId: 'neurology' },
  { label: 'Kidney Transplant', specId: 'nephrology' },
  { label: 'Living Donor Liver Transplant', specId: 'gastro' },
  { label: 'EBUS Bronchoscopy', specId: 'pulmonology' },
  { label: 'Level-III NICU Care', specId: 'paediatrics' },
];

export default function SpecialitiesSection({
  onSelectSpeciality,
  onOpenBooking,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All Centres');
  const [searchTerm, setSearchTerm] = useState('');

  // Full Department Sub-Page Overlay state
  const [detailSpec, setDetailSpec] = useState(null);
  const [detailTab, setDetailTab] = useState('overview');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  // Side-by-Side Comparison state (up to 3 departments)
  const [compareIds, setCompareIds] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const enrichedSpecialities = useMemo(() => {
    return SPECIALITIES.map((spec) => ({
      ...spec,
      meta: SPECIALITY_META[spec.id] || SPECIALITY_META.cardiac,
    }));
  }, []);

  const filteredSpecialities = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return enrichedSpecialities.filter((spec) => {
      const matchesCat =
        selectedCategory === 'All Centres' ||
        spec.meta.category === selectedCategory;
      const matchesQuery =
        !q ||
        spec.name.toLowerCase().includes(q) ||
        spec.summary.toLowerCase().includes(q) ||
        spec.procedures.some((p) => p.toLowerCase().includes(q)) ||
        spec.meta.conditions.some((c) => c.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [enrichedSpecialities, selectedCategory, searchTerm]);

  const openDepartmentPage = (spec, initialTab = 'overview') => {
    setDetailSpec(spec);
    setDetailTab(initialTab);
    setOpenFaqIdx(0);
  };

  const handleBookAction = (prefill, fallbackSpec) => {
    if (typeof onOpenBooking === 'function') {
      setDetailSpec(null);
      setCompareOpen(false);
      onOpenBooking(prefill);
      return;
    }
    if (typeof onSelectSpeciality === 'function' && fallbackSpec) {
      setDetailSpec(null);
      onSelectSpeciality(fallbackSpec);
    }
  };

  const toggleCompare = (specId) => {
    setCompareIds((prev) => {
      if (prev.includes(specId)) {
        return prev.filter((id) => id !== specId);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), specId];
      }
      return [...prev, specId];
    });
  };

  const comparedDepartments = useMemo(
    () => enrichedSpecialities.filter((s) => compareIds.includes(s.id)),
    [enrichedSpecialities, compareIds]
  );

  const departmentDoctors = useMemo(() => {
    if (!detailSpec) return [];
    const exact = DOCTORS.filter((d) => d.speciality === detailSpec.name);
    return exact.length > 0 ? exact : DOCTORS.slice(0, 2);
  }, [detailSpec]);

  return (
    <section id="specialities" className="section">
      <div className="container">
        {/* SECTION HEADER + CLINICAL STATS */}
        <div className="section-header spec-section-header">
          <div>
            <span className="section-eyebrow">Centres of Excellence</span>
            <h2 className="section-title">Core Medical Specialities</h2>
            <p className="section-sub">
              Multidisciplinary clinical teams delivering evidence-based treatment across
              super-specialities, robotic surgery suites, and 24x7 critical care units.
            </p>
          </div>

          <div className="spec-header-stats">
            <div className="spec-mini-stat">
              <strong>30+</strong>
              <span>Sub-Specialities</span>
            </div>
            <div className="spec-mini-stat">
              <strong>85,000+</strong>
              <span>Annual Procedures</span>
            </div>
            <div className="spec-mini-stat">
              <strong>99.1%</strong>
              <span>Clinical Safety</span>
            </div>
          </div>
        </div>

        {/* FILTER TABS + LIVE PROCEDURE SEARCH BAR */}
        <div className="spec-controls-bar">
          <div className="spec-cat-tabs">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`tab-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="spec-search-wrap">
            <Search size={16} className="spec-search-icon" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search speciality, condition or procedure (e.g., Robotic, CAR-T)..."
            />
            {searchTerm && (
              <button
                type="button"
                className="spec-search-clear"
                onClick={() => setSearchTerm('')}
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>

        {/* FLOATING COMPARE BAR (WHEN 1+ SELECTED) */}
        {compareIds.length > 0 && (
          <div className="spec-compare-bar">
            <div className="spec-compare-left">
              <Scale size={18} />
              <span>
                <strong>{compareIds.length} / 3</strong> departments selected for
                comparison:
              </span>
              <div className="spec-compare-pills">
                {comparedDepartments.map((dept) => (
                  <span key={dept.id} className="compare-pill">
                    {dept.name}
                    <button
                      type="button"
                      onClick={() => toggleCompare(dept.id)}
                      aria-label={`Remove ${dept.name}`}
                    >
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
            </div>
            <div className="spec-compare-actions">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setCompareIds([])}
              >
                Clear
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                disabled={compareIds.length < 2}
                onClick={() => setCompareOpen(true)}
              >
                Compare Now ({compareIds.length})
              </button>
            </div>
          </div>
        )}

        {/* UPGRADED 4x2 SPECIALITIES CARD GRID */}
        {filteredSpecialities.length === 0 ? (
          <div className="spec-empty-state">
            <p>
              No speciality or procedure matched &ldquo;{searchTerm}&rdquo;. Try searching
              for Cardiac, Robotic, Kidney, or reset filters.
            </p>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All Centres');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="specialities-grid spec-grid-advanced">
            {filteredSpecialities.map((spec) => {
              const IconComp = ICON_MAP[spec.icon] || Activity;
              const isCompared = compareIds.includes(spec.id);
              return (
                <div
                  key={spec.id}
                  className={`spec-card spec-card-advanced ${
                    isCompared ? 'spec-card-selected' : ''
                  }`}
                >
                  {/* Card Visual Banner */}
                  <div className="spec-card-banner">
                    <img src={spec.meta.banner} alt={spec.name} loading="lazy" />
                    <div className="spec-banner-overlay" />
                    <span className="spec-banner-badge">{spec.meta.badge}</span>
                    <div className="spec-icon spec-icon-floating">
                      <IconComp size={22} />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="spec-card-content">
                    <div>
                      <div className="spec-meta-tag">{spec.meta.successRate}</div>
                      <h3>{spec.name}</h3>
                      <p>{spec.summary}</p>

                      <ul className="spec-preview-procs">
                        {spec.procedures.slice(0, 2).map((proc) => (
                          <li key={proc}>
                            <CheckCircle2 size={13} /> <span>{proc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="spec-card-footer">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        style={{ flex: 1 }}
                        onClick={() => openDepartmentPage(spec, 'overview')}
                      >
                        Explore <ArrowRight size={14} />
                      </button>
                      <button
                        type="button"
                        className={`spec-compare-btn ${isCompared ? 'active' : ''}`}
                        onClick={() => toggleCompare(spec.id)}
                        title="Compare department"
                      >
                        <Scale size={14} /> {isCompared ? 'Added' : 'Compare'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* FLAGSHIP PROCEDURES QUICK-JUMP STRIP */}
        <div className="flagship-procs-strip">
          <div className="flagship-label">
            <Sparkles size={16} /> Flagship Procedures:
          </div>
          <div className="flagship-chips">
            {FLAGSHIP_PROCEDURES.map((item) => (
              <button
                key={item.label}
                type="button"
                className="flagship-chip"
                onClick={() => {
                  const target = enrichedSpecialities.find((s) => s.id === item.specId);
                  if (target) openDepartmentPage(target, 'procedures');
                }}
              >
                {item.label} <ArrowRight size={12} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* FULL DEPARTMENT SUB-PAGE OVERLAY (4 INTERACTIVE TABS) */}
      {detailSpec && (
        <div className="modal-backdrop" onClick={() => setDetailSpec(null)}>
          <div
            className="modal-box modal-box-xl dept-page-modal"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Department Hero Header */}
            <div
              className="dept-hero-banner"
              style={{
                backgroundImage: `linear-gradient(105deg, rgba(0, 42, 41, 0.94) 0%, rgba(6, 78, 75, 0.85) 60%, rgba(0, 156, 149, 0.72) 100%), url("${detailSpec.meta.banner}")`,
              }}
            >
              <button
                type="button"
                className="modal-close dept-close-btn"
                onClick={() => setDetailSpec(null)}
                aria-label="Close department view"
              >
                <X size={18} />
              </button>

              <div className="dept-hero-top">
                <span className="dept-badge-yellow">{detailSpec.meta.badge}</span>
                <span className="dept-badge-glass">{detailSpec.meta.category}</span>
              </div>

              <h2>{detailSpec.name}</h2>
              <p className="dept-hero-sub">{detailSpec.summary}</p>

              <div className="dept-kpi-row">
                <div className="dept-kpi">
                  <Award size={16} />
                  <span>{detailSpec.meta.successRate}</span>
                </div>
                <div className="dept-kpi">
                  <Activity size={16} />
                  <span>{detailSpec.meta.casesPerYear}</span>
                </div>
                <div className="dept-kpi">
                  <Clock size={16} />
                  <span>Avg Stay: {detailSpec.meta.avgStay}</span>
                </div>
                <div className="dept-kpi">
                  <ShieldCheck size={16} />
                  <span>Cashless TPA Ready</span>
                </div>
              </div>
            </div>

            {/* Department Sub-Navigation Tabs */}
            <div className="dept-tabs-bar">
              {[
                { id: 'overview', label: 'Overview & Tech' },
                {
                  id: 'procedures',
                  label: `Procedures & Cost (${detailSpec.procedures.length})`,
                },
                {
                  id: 'doctors',
                  label: `Lead Specialists (${departmentDoctors.length})`,
                },
                { id: 'faqs', label: 'Patient FAQs' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`dept-tab-btn ${detailTab === t.id ? 'active' : ''}`}
                  onClick={() => setDetailTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Department Sub-Page Body */}
            <div className="modal-body dept-modal-body">
              {/* TAB 1: OVERVIEW & TECHNOLOGY */}
              {detailTab === 'overview' && (
                <div className="dept-overview-grid">
                  <div className="dept-info-card">
                    <h4>
                      <Cpu size={17} color="#009C95" /> Advanced Clinical Technology
                    </h4>
                    <ul className="dept-check-list">
                      {detailSpec.meta.technology.map((tech) => (
                        <li key={tech}>
                          <CheckCircle2 size={15} color="#009C95" /> <span>{tech}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="dept-readiness-box">
                      <div>
                        <strong>Robotic / Suite Capability:</strong>{' '}
                        {detailSpec.meta.robotic}
                      </div>
                      <div>
                        <strong>24x7 Emergency Protocol:</strong>{' '}
                        {detailSpec.meta.emergency24x7}
                      </div>
                    </div>
                  </div>

                  <div className="dept-info-card">
                    <h4>
                      <Stethoscope size={17} color="#009C95" /> Conditions Treated
                    </h4>
                    <div className="dept-conditions-grid">
                      {detailSpec.meta.conditions.map((cond) => (
                        <div key={cond} className="dept-condition-pill">
                          {cond}
                        </div>
                      ))}
                    </div>

                    <h4 style={{ marginTop: 18, marginBottom: 10 }}>
                      <Building2 size={17} color="#009C95" /> Available Across Hubs
                    </h4>
                    <div className="dept-hubs-row">
                      {HOSPITALS.slice(0, 4).map((h) => (
                        <span key={h.id} className="dept-hub-chip">
                          {h.city}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: PROCEDURES & INDICATIVE COST */}
              {detailTab === 'procedures' && (
                <div className="dept-procedures-list">
                  {detailSpec.procedures.map((proc, index) => {
                    const info = detailSpec.meta.procedureDetails[index] || {
                      stay: '2–4 Days',
                      recovery: '2 Weeks',
                      cost: 'On Evaluation',
                    };
                    return (
                      <div key={proc} className="dept-proc-row">
                        <div>
                          <h4 style={{ fontSize: '1rem', marginBottom: 4 }}>{proc}</h4>
                          <div className="dept-proc-meta">
                            <span>Hospital Stay: {info.stay}</span>
                            <span>•</span>
                            <span>Recovery: {info.recovery}</span>
                          </div>
                        </div>
                        <div className="dept-proc-right">
                          <div className="dept-cost-pill">{info.cost}</div>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() =>
                              handleBookAction(
                                {
                                  speciality: detailSpec.name,
                                  type: `Cost Estimate: ${proc}`,
                                },
                                detailSpec
                              )
                            }
                          >
                            Get Estimate
                          </button>
                        </div>
                      </div>
                    );
                  })}
                  <p className="dept-cost-note">
                    * Indicative self-pay ranges in INR across Teztecch hubs. Exact package
                    pricing depends on room category, comorbidities, and insurance coverage.
                  </p>
                </div>
              )}

              {/* TAB 3: LEAD SPECIALISTS */}
              {detailTab === 'doctors' && (
                <div className="dept-doctors-grid">
                  {departmentDoctors.map((doc) => (
                    <div key={doc.id} className="dept-doc-card">
                      <div className="dept-doc-head">
                        <img
                          src={doc.photo}
                          alt={doc.name}
                          className="dept-doc-avatar"
                        />
                        <div>
                          <h4 style={{ fontSize: '1rem' }}>{doc.name}</h4>
                          <div
                            style={{
                              fontSize: '0.8rem',
                              color: 'var(--tez-primary)',
                              fontWeight: 600,
                            }}
                          >
                            {doc.designation}
                          </div>
                          <div style={{ fontSize: '0.78rem', opacity: 0.8 }}>
                            {doc.hospital}
                          </div>
                        </div>
                      </div>
                      <div className="dept-doc-footer">
                        <span className="dept-doc-fee">
                          {doc.experience} • ₹{doc.fee}
                        </span>
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() =>
                            handleBookAction(
                              {
                                doctor: doc.name,
                                speciality: doc.speciality,
                                hospital: doc.hospital,
                              },
                              detailSpec
                            )
                          }
                        >
                          <CalendarPlus size={14} /> Book Slot
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB 4: PATIENT FAQs */}
              {detailTab === 'faqs' && (
                <div className="dept-faq-list">
                  {detailSpec.meta.faqs.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div key={faq.q} className="dept-faq-item">
                        <button
                          type="button"
                          className="dept-faq-q"
                          onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                        >
                          <span>{faq.q}</span>
                          {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                        </button>
                        {isOpen && <p className="dept-faq-a">{faq.a}</p>}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Sticky Bottom CTA Bar inside Department Sub-Page */}
              <div className="dept-bottom-cta">
                <div>
                  <strong style={{ color: 'var(--tez-deep)' }}>
                    Need personalised guidance for {detailSpec.name}?
                  </strong>
                  <div style={{ fontSize: '0.82rem', opacity: 0.85 }}>
                    Book an OPD consultation, video second opinion, or treatment estimate.
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() =>
                      handleBookAction(
                        {
                          speciality: detailSpec.name,
                          type: 'Cost Estimate & Second Opinion',
                        },
                        detailSpec
                      )
                    }
                  >
                    <PhoneCall size={14} /> Second Opinion
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() =>
                      handleBookAction({ speciality: detailSpec.name }, detailSpec)
                    }
                  >
                    <CalendarPlus size={14} /> Book Consultation
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SIDE-BY-SIDE DEPARTMENT COMPARISON MODAL */}
      {compareOpen && (
        <div className="modal-backdrop" onClick={() => setCompareOpen(false)}>
          <div
            className="modal-box modal-box-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h3>Compare Centres of Excellence</h3>
                <div style={{ fontSize: '0.82rem', opacity: 0.82 }}>
                  Side-by-side clinical readiness, robotics, and procedure scope
                </div>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setCompareOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              <div className="compare-table-wrap">
                <table className="compare-table">
                  <thead>
                    <tr>
                      <th>Clinical Parameter</th>
                      {comparedDepartments.map((d) => (
                        <th key={d.id}>{d.name}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>Category</strong>
                      </td>
                      {comparedDepartments.map((d) => (
                        <td key={d.id}>{d.meta.category}</td>
                      ))}
                    </tr>
                    <tr>
                      <td>
                        <strong>Outcomes &amp; Safety</strong>
                      </td>
                      {comparedDepartments.map((d) => (
                        <td key={d.id}>{d.meta.successRate}</td>
                      ))}
                    </tr>
                    <tr>
                      <td>
                        <strong>Robotic / Tech Suite</strong>
                      </td>
                      {comparedDepartments.map((d) => (
                        <td key={d.id}>{d.meta.robotic}</td>
                      ))}
                    </tr>
                    <tr>
                      <td>
                        <strong>24x7 Emergency</strong>
                      </td>
                      {comparedDepartments.map((d) => (
                        <td key={d.id}>{d.meta.emergency24x7}</td>
                      ))}
                    </tr>
                    <tr>
                      <td>
                        <strong>Typical Stay</strong>
                      </td>
                      {comparedDepartments.map((d) => (
                        <td key={d.id}>{d.meta.avgStay}</td>
                      ))}
                    </tr>
                    <tr>
                      <td>
                        <strong>Flagship Procedures</strong>
                      </td>
                      {comparedDepartments.map((d) => (
                        <td key={d.id}>
                          <ul className="compare-proc-list">
                            {d.procedures.map((p) => (
                              <li key={p}>{p}</li>
                            ))}
                          </ul>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td>
                        <strong>Action</strong>
                      </td>
                      {comparedDepartments.map((d) => (
                        <td key={d.id}>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() =>
                              handleBookAction({ speciality: d.name }, d)
                            }
                          >
                            Book Consult
                          </button>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}