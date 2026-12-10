import React, { useMemo, useState } from 'react';
import {
  MapPin,
  Phone,
  BedDouble,
  Search,
  X,
  Star,
  ShieldCheck,
  Navigation,
  Layers,
  Building2,
  Clock,
  CheckCircle2,
  CalendarPlus,
  ArrowRight,
  Plane,
  Train,
  Activity,
  Copy,
  Check,
  ExternalLink,
  Stethoscope,
  Sparkles,
  Globe,
  Box,
} from 'lucide-react';
import { DOCTORS, HOSPITALS } from '../data/mockData';

const REGIONS = ['All', 'West India', 'North India', 'South India', 'East India'];

const FACILITY_FILTERS = [
  { id: 'all', label: 'All Campuses' },
  { id: 'jci', label: 'JCI Accredited' },
  { id: 'robotic', label: 'Robotic Surgery Suite' },
  { id: 'transplant', label: 'Organ Transplant Hub' },
];

// Detailed campus metadata, coordinates & 3D tower blueprints for all 6 hospitals
const HOSPITAL_DETAILS = {
  'nagpur-hq': {
    shortName: 'Nagpur Flagship HQ',
    rating: 4.9,
    reviews: 1240,
    icuBeds: '110 ICU Beds',
    modularOTs: '14 Modular OTs',
    erWait: '< 5 mins',
    hasJCI: true,
    hasRobotic: true,
    hasTransplant: true,
    mapQuery: 'Ayodhya Nagar, Nagpur, Maharashtra 440024',
    coords: '21.1139° N, 79.1066° E',
    airport: '18 mins (7.8 km) from Dr. Babasaheb Ambedkar Intl. Airport',
    railway: '14 mins (5.2 km) from Nagpur Junction Railway Station',
    overview:
      'Teztecch Memorial Super-Speciality Hospital in Ayodhya Nagar is our flagship Central India quaternary care hub, equipped with Green Corridor cardiac transplant suites, CT-guided robotic orthopaedics, and 24x7 Level-1 trauma care.',
    centres: [
      'Interventional Cardiology & CTVS',
      'Robotic Joint Replacement',
      '24x7 Stroke & Neurosciences',
      'Medical & Surgical Oncology',
      'Nephrology & Dialysis Unit',
      'Level-III NICU & Paediatrics',
    ],
    amenities: [
      '24x7 ACLS Cardiac Ambulance Fleet',
      'In-House NABL Diagnostics & 3T MRI',
      '24x7 Blood Bank & Pharmacy',
      'Cashless TPA & Corporate Insurance Desk',
      'Multi-Level Valet & EV Parking',
      'Patient Family Lounge & Cafeteria',
    ],
    floors: [
      {
        level: 'Floor 4',
        title: 'Executive Suites & International Lounge',
        beds: '64 Private Suites',
        highlights: 'Deluxe & Presidential rooms, family pantry, international coordinator desk',
      },
      {
        level: 'Floor 3',
        title: 'Cardiac, Neuro & Organ Transplant ICUs',
        beds: '110 Critical Care Beds',
        highlights: 'Negative-pressure isolation ICUs, 1:1 nursing care, central telemetry',
      },
      {
        level: 'Floor 2',
        title: 'Robotic Surgery & Hybrid Cath Labs',
        beds: '14 Modular OTs',
        highlights: 'Robotic knee/spine arm, Bi-plane Cath Lab, HEPA laminar airflow suites',
      },
      {
        level: 'Floor 1',
        title: 'OPD Clinics & NABL Diagnostics Wing',
        beds: '48 Consult Chambers',
        highlights: '3-Tesla MRI, 256-Slice CT, 2D Echo, Digital X-Ray, Sample Collection',
      },
      {
        level: 'Ground',
        title: '24x7 Trauma ER, Ambulance Bay & Pharmacy',
        beds: '32 Rapid Triage Beds',
        highlights: 'Dedicated Green Corridor entry, Chest Pain & Stroke Fast-Track, TPA Desk',
      },
    ],
  },
  'mumbai-mulund': {
    shortName: 'Mumbai – Mulund',
    rating: 4.9,
    reviews: 980,
    icuBeds: '85 ICU Beds',
    modularOTs: '11 Modular OTs',
    erWait: '< 6 mins',
    hasJCI: true,
    hasRobotic: true,
    hasTransplant: true,
    mapQuery: 'Goregaon Mulund Link Road, Mulund West, Mumbai 400078',
    coords: '19.1635° N, 72.9410° E',
    airport: '38 mins (17.5 km) from Chhatrapati Shivaji Maharaj Intl. Airport',
    railway: '8 mins (2.6 km) from Mulund Railway Station (Central Line)',
    overview:
      'A premier JCI-accredited quaternary care campus on the Goregaon-Mulund Link Road, recognised across Western India for Bone Marrow Transplantation, CAR-T genomic oncology, and robotic minimally invasive surgeries.',
    centres: [
      'Haematology & Bone Marrow Transplant',
      'Robotic Oncosurgery & Genomics',
      'Interventional Cardiology',
      'Liver & GI Sciences',
      'Orthopaedics & Sports Injury',
      'Critical Care & Pulmonology',
    ],
    amenities: [
      'Dedicated HEPA-Filtered BMT Suites',
      'Day-Care Chemotherapy Lounge',
      '24x7 Emergency & Trauma Bay',
      'PET-CT & Genomic Lab Wing',
      'Cashless Insurance & International Desk',
      'Basement Covered Parking',
    ],
    floors: [
      {
        level: 'Floor 4',
        title: 'HEPA Bone Marrow Transplant & Oncology Wing',
        beds: '42 Isolation Suites',
        highlights: 'CAR-T therapy units, Tumour Board conference room, day-care chemo',
      },
      {
        level: 'Floor 3',
        title: 'Multi-Speciality Wards & Private Rooms',
        beds: '180 Inpatient Beds',
        highlights: 'Twin sharing, single deluxe rooms, physiotherapy rehab studio',
      },
      {
        level: 'Floor 2',
        title: 'Robotic Surgical Suites & ICU Complex',
        beds: '85 ICU + 11 OTs',
        highlights: 'Da Vinci robotic console, surgical recovery bays, modular OTs',
      },
      {
        level: 'Floor 1',
        title: 'Specialist OPD & PET-CT Diagnostics',
        beds: '38 Consult Chambers',
        highlights: 'PET-CT, Digital Mammography, Endoscopy & Heart Checkup Lounge',
      },
      {
        level: 'Ground',
        title: '24x7 Emergency, Blood Bank & Admission Desk',
        beds: '24 ER Beds',
        highlights: 'Express TPA pre-authorisation, 24x7 Pharmacy, Ambulance Dock',
      },
    ],
  },
  'gurugram-fmri': {
    shortName: 'Gurugram Research Hub',
    rating: 4.9,
    reviews: 1520,
    icuBeds: '140 ICU Beds',
    modularOTs: '16 Modular OTs',
    erWait: '< 5 mins',
    hasJCI: true,
    hasRobotic: true,
    hasTransplant: true,
    mapQuery: 'Sector 44, Opposite HUDA City Centre, Gurugram, Haryana',
    coords: '28.4595° N, 77.0725° E',
    airport: '25 mins (16 km) from Indira Gandhi Intl. Airport (T3)',
    railway: '3 mins (400 m) from Millennium City Centre Metro Station',
    overview:
      'Our flagship 500-bed Northern India research campus in Sector 44 Gurugram, housing NCR’s leading 24x7 Acute Stroke Centre, Gamma Knife neuro-radiosurgery, and international medical tourism suites.',
    centres: [
      'Neurology, Stroke & Spine Robotics',
      'Comprehensive Cancer Institute',
      'Cardiac Sciences & Heart Transplant',
      'Robotic Orthopaedics',
      'Hepatobiliary & Liver Transplant',
      'International Patient Services',
    ],
    amenities: [
      'Helipad & Green Corridor Access',
      'Bi-Plane Neuro-Cath & 3T Silent MRI',
      'Multilingual International Translators',
      '24x7 Blood Centre & Stem Cell Bank',
      'Executive Health Checkup Lounge',
      'Metro Shuttle & Multi-Level Parking',
    ],
    floors: [
      {
        level: 'Floor 4',
        title: 'International Wing & Presidential Suites',
        beds: '80 Luxury Suites',
        highlights: 'Dedicated multilingual care managers, visa & airport desk',
      },
      {
        level: 'Floor 3',
        title: 'Neuro, Cardiac & Transplant ICUs',
        beds: '140 Critical Care Beds',
        highlights: 'Continuous EEG monitoring, ECMO bay, infection-free airlocks',
      },
      {
        level: 'Floor 2',
        title: 'Robotic OTs & Bi-Plane Neuro-Cath Lab',
        beds: '16 Modular OTs',
        highlights: 'Gamma Knife, Spine Navigation, Intra-Operative MRI Suite',
      },
      {
        level: 'Floor 1',
        title: 'Super-Speciality OPD & Wellness Centre',
        beds: '60 Consult Rooms',
        highlights: 'Preventive checkup lounges, FibroScan, 3T MRI, NABL Labs',
      },
      {
        level: 'Ground',
        title: '24x7 Stroke ER & Trauma Command',
        beds: '38 ER Beds',
        highlights: 'Direct CT-to-Thrombolysis lane, 24x7 Pharmacy, Valet Drop-off',
      },
    ],
  },
  'delhi-vasant': {
    shortName: 'New Delhi – Vasant Kunj',
    rating: 4.8,
    reviews: 840,
    icuBeds: '78 ICU Beds',
    modularOTs: '10 Modular OTs',
    erWait: '< 6 mins',
    hasJCI: false,
    hasRobotic: true,
    hasTransplant: true,
    mapQuery: 'Sector B, Pocket 1, Vasant Kunj, New Delhi 110070',
    coords: '28.5245° N, 77.1566° E',
    airport: '18 mins (9.5 km) from Indira Gandhi Intl. Airport',
    railway: '12 mins (5.1 km) from Chhatarpur Metro Station',
    overview:
      'Located in South Delhi’s Vasant Kunj, Teztecch Heart & Trauma Institute is celebrated for ABO-incompatible kidney transplants, laser urology, 24x7 cardiac cath labs, and rapid orthopaedic trauma care.',
    centres: [
      'Nephrology & Kidney Transplant',
      'Laser Urology & Robotic Prostate Care',
      'Interventional Cardiology',
      'Level-1 Trauma & Orthopaedics',
      'Pulmonology & Critical Care',
      'Gastroenterology & Endoscopy',
    ],
    amenities: [
      'Ultra-Pure RO 30-Bed Dialysis Suite',
      '100W Holmium Laser Urology Wing',
      '24x7 Cardiac & Trauma Emergency',
      'CGHS, ECHS & Cashless TPA Empanelled',
      'In-House Diagnostics & Pharmacy',
      'Dedicated Patient Parking',
    ],
    floors: [
      {
        level: 'Floor 4',
        title: 'Transplant Isolation & Private Deluxe Rooms',
        beds: '60 Suites',
        highlights: 'Post-kidney transplant sterile rooms, dietician counselling hub',
      },
      {
        level: 'Floor 3',
        title: 'Haemodialysis Centre & Renal ICU',
        beds: '78 ICU + 30 Dialysis',
        highlights: 'Ultra-pure water dialysis, CRRT bedside ICU units, 3 daily shifts',
      },
      {
        level: 'Floor 2',
        title: 'Modular OTs, Laser Urology & Cath Lab',
        beds: '10 Modular OTs',
        highlights: 'RIRS laser stone suite, cardiac angioplasty & vascular OT',
      },
      {
        level: 'Floor 1',
        title: 'Outpatient Clinics & Imaging Diagnostics',
        beds: '34 Consult Chambers',
        highlights: '1.5T MRI, 128-Slice CT, Uroflowmetry, Treadmill & Echo Lab',
      },
      {
        level: 'Ground',
        title: '24x7 Trauma ER & Insurance Desk',
        beds: '22 ER Beds',
        highlights: 'CGHS/ECHS priority counter, 24x7 Pharmacy, Ambulance Entry',
      },
    ],
  },
  'bengaluru-bg': {
    shortName: 'Bengaluru – Bannerghatta',
    rating: 4.9,
    reviews: 1120,
    icuBeds: '105 ICU Beds',
    modularOTs: '13 Modular OTs',
    erWait: '< 6 mins',
    hasJCI: true,
    hasRobotic: true,
    hasTransplant: true,
    mapQuery: '154/9 Bannerghatta Road, Bengaluru, Karnataka 560076',
    coords: '12.8950° N, 77.5986° E',
    airport: '65 mins (43 km) from Kempegowda International Airport',
    railway: '15 mins (4.8 km) from Jayadeva Metro Interchange',
    overview:
      'Our JCI-accredited South India hub on Bannerghatta Road unites cutting-edge robotic surgery, smart digital ICU monitoring, and minimally invasive cardiac, neuro, and orthopaedic care for Bengaluru and global patients.',
    centres: [
      'Robotic Cardiac & Thoracic Surgery',
      'Neurosurgery & Minimally Invasive Spine',
      'Robotic Joint & Sports Medicine',
      'Gastroenterology & Bariatric Surgery',
      'Oncology & Precision Medicine',
      'Neonatology & Women’s Care',
    ],
    amenities: [
      'AI-Enabled Smart Digital ICU Pods',
      'Robotic Rehabilitation & Gait Lab',
      '24x7 Emergency & Air-Ambulance Desk',
      'International Patient Concierge',
      'NABL Molecular Pathology Lab',
      'Multi-Tier EV-Ready Parking',
    ],
    floors: [
      {
        level: 'Floor 4',
        title: 'Executive Suites & Women/Child Wing',
        beds: '72 Suites + NICU',
        highlights: 'Level-III NICU, birthing suites, family recovery lounges',
      },
      {
        level: 'Floor 3',
        title: 'Smart Telemetry ICUs & Step-Down Units',
        beds: '105 Critical Care Beds',
        highlights: 'AI early-warning vitals monitoring, specialist intensivist pods',
      },
      {
        level: 'Floor 2',
        title: 'Robotic Surgical & Cath Lab Complex',
        beds: '13 Modular OTs',
        highlights: 'Dual robotic surgical suites, hybrid vascular cath lab',
      },
      {
        level: 'Floor 1',
        title: 'Multi-Speciality OPD & Diagnostics',
        beds: '44 Consult Rooms',
        highlights: '3T MRI, DEXA Bone Scan, Executive Corporate Health Wing',
      },
      {
        level: 'Ground',
        title: '24x7 Emergency, Diagnostics & Pharmacy',
        beds: '28 ER Beds',
        highlights: 'Rapid trauma triage, cashless corporate TPA desk, cafeteria',
      },
    ],
  },
  'kolkata-anandapur': {
    shortName: 'Kolkata – Anandapur',
    rating: 4.8,
    reviews: 790,
    icuBeds: '92 ICU Beds',
    modularOTs: '10 Modular OTs',
    erWait: '< 6 mins',
    hasJCI: false,
    hasRobotic: false,
    hasTransplant: true,
    mapQuery: '730 Anandapur, E.M. Bypass, Kolkata, West Bengal 700107',
    coords: '22.5193° N, 88.4017° E',
    airport: '35 mins (19 km) from Netaji Subhas Chandra Bose Intl. Airport',
    railway: '12 mins (3.5 km) from Ruby / Hemanta Mukhopadhyay Metro',
    overview:
      'Located along Kolkata’s E.M. Bypass, Teztecch Hospital & Kidney Institute is Eastern India’s referral centre for interventional pulmonology, sleep medicine, renal transplantation, and cardiac critical care.',
    centres: [
      'Pulmonology, EBUS & Sleep Medicine',
      'Nephrology & Kidney Institute',
      'Cardiac Sciences & Electrophysiology',
      'Gastroenterology & GI Surgery',
      'Orthopaedics & Trauma',
      'ECMO & Critical Care Medicine',
    ],
    amenities: [
      'Level-1 Sleep Apnoea Diagnostics Lab',
      'EBUS Video Bronchoscopy & Cryotherapy',
      '24x7 ECMO & Respiratory ICU',
      '24x7 Dialysis & Renal Transplant Unit',
      'Cashless Insurance & Swasthya Support Desk',
      'Ample Surface & Covered Parking',
    ],
    floors: [
      {
        level: 'Floor 4',
        title: 'Private Deluxe Suites & Sleep Study Lab',
        beds: '58 Private Rooms',
        highlights: 'Soundproof Level-1 Polysomnography sleep suites, quiet recovery wing',
      },
      {
        level: 'Floor 3',
        title: 'Respiratory ECMO, Cardiac & Renal ICUs',
        beds: '92 Critical Care Beds',
        highlights: 'Negative-pressure respiratory isolation, ECMO life support bays',
      },
      {
        level: 'Floor 2',
        title: 'Modular OTs, EBUS Suite & Dialysis Wing',
        beds: '10 OTs + 24 Dialysis',
        highlights: 'Interventional bronchoscopy, urology laser & transplant OTs',
      },
      {
        level: 'Floor 1',
        title: 'Specialist OPD & Imaging Hub',
        beds: '36 Consult Rooms',
        highlights: 'PFT Spirometry, 1.5T MRI, High-Res Chest CT, Pathology Lab',
      },
      {
        level: 'Ground',
        title: '24x7 Emergency, Blood Bank & TPA Desk',
        beds: '26 ER Beds',
        highlights: 'Direct E.M. Bypass ambulance bay, 24x7 pharmacy & admissions',
      },
    ],
  },
};

const ROOM_TARIFFS = [
  {
    type: 'General / Multi-Bed Ward',
    rate: '₹2,800 – ₹4,200 / day',
    includes: '24x7 nursing, central oxygen, patient diet meals',
  },
  {
    type: 'Twin-Sharing Semi-Private',
    rate: '₹5,500 – ₹7,500 / day',
    includes: 'Air-conditioned room, attendant sofa, privacy curtain, TV',
  },
  {
    type: 'Single Private Deluxe Room',
    rate: '₹9,000 – ₹12,500 / day',
    includes: 'Dedicated attendant bed, Wi-Fi, ensuite bath, personalised meals',
  },
  {
    type: 'Executive / Presidential Suite',
    rate: '₹16,000 – ₹24,000 / day',
    includes: 'Separate visitor lounge, pantry, priority discharge & concierge',
  },
  {
    type: 'Critical Care ICU / NICU',
    rate: '₹14,000 – ₹22,000 / day',
    includes: '1:1 intensivist nursing, multi-para telemetry, ventilator support',
  },
];

function getMapEmbedUrl(query, mode) {
  // t=k -> 3D Satellite Aerial view | t=m -> Clean Street & Transit map
  const t = mode === 'satellite' ? 'k' : 'm';
  const zoom = mode === 'satellite' ? 17 : 15;
  return `https://maps.google.com/maps?q=${encodeURIComponent(
    query
  )}&t=${t}&z=${zoom}&ie=UTF8&iwloc=&output=embed`;
}

function getDirectionsUrl(query) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export default function HospitalsSection({ onOpenBooking }) {
  const [activeRegion, setActiveRegion] = useState('All');
  const [facilityFilter, setFacilityFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Inline Interactive 3D Map & Campus Explorer state
  const [selectedMapHospId, setSelectedMapHospId] = useState(HOSPITALS[0].id);
  const [explorerMode, setExplorerMode] = useState('satellite'); // 'satellite' | 'street' | 'tower3d'
  const [selectedFloorIdx, setSelectedFloorIdx] = useState(2);
  const [copiedId, setCopiedId] = useState('');

  // Full Hospital Campus Sub-Page Modal state
  const [detailHosp, setDetailHosp] = useState(null);
  const [detailTab, setDetailTab] = useState('overview');
  const [modalMapMode, setModalMapMode] = useState('satellite');
  const [modalFloorIdx, setModalFloorIdx] = useState(0);

  const enrichedHospitals = useMemo(() => {
    return HOSPITALS.map((h) => ({
      ...h,
      meta: HOSPITAL_DETAILS[h.id] || HOSPITAL_DETAILS['nagpur-hq'],
    }));
  }, []);

  const visibleHospitals = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return enrichedHospitals.filter((h) => {
      const matchesRegion = activeRegion === 'All' || h.region === activeRegion;
      const matchesFacility =
        facilityFilter === 'all' ||
        (facilityFilter === 'jci' && h.meta.hasJCI) ||
        (facilityFilter === 'robotic' && h.meta.hasRobotic) ||
        (facilityFilter === 'transplant' && h.meta.hasTransplant);
      const matchesSearch =
        !q ||
        h.name.toLowerCase().includes(q) ||
        h.city.toLowerCase().includes(q) ||
        h.address.toLowerCase().includes(q) ||
        h.meta.centres.some((c) => c.toLowerCase().includes(q));
      return matchesRegion && matchesFacility && matchesSearch;
    });
  }, [enrichedHospitals, activeRegion, facilityFilter, searchTerm]);

  const activeMapHosp = useMemo(() => {
    return (
      enrichedHospitals.find((h) => h.id === selectedMapHospId) ||
      enrichedHospitals[0]
    );
  }, [enrichedHospitals, selectedMapHospId]);

  const campusDoctors = useMemo(() => {
    if (!detailHosp) return [];
    const exact = DOCTORS.filter((d) => d.hospital === detailHosp.name);
    return exact.length > 0 ? exact : DOCTORS.slice(0, 2);
  }, [detailHosp]);

  const handleCopyAddress = (id, text) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(''), 2200);
  };

  const openCampusModal = (hosp, initialTab = 'overview') => {
    setDetailHosp(hosp);
    setDetailTab(initialTab);
    setModalMapMode('satellite');
    setModalFloorIdx(2);
  };

  return (
    <section id="hospitals" className="section">
      <div className="container">
        {/* SECTION HEADER + PAN-INDIA METRICS */}
        <div className="section-header hosp-section-header">
          <div>
            <span className="section-eyebrow">Destination Healthcare &amp; 3D Campus Maps</span>
            <h2 className="section-title">Our Hospital Network Across India</h2>
            <p className="section-sub">
              Explore our NABH &amp; JCI accredited campuses in interactive 3D satellite
              view, inspect floor-by-floor medical towers, and get direct campus routes.
            </p>
          </div>

          <div className="spec-header-stats">
            <div className="spec-mini-stat">
              <strong>6 Hubs</strong>
              <span>Pan-India Network</span>
            </div>
            <div className="spec-mini-stat">
              <strong>2,300+</strong>
              <span>Featured Beds</span>
            </div>
            <div className="spec-mini-stat">
              <strong>610+</strong>
              <span>24x7 ICU Beds</span>
            </div>
          </div>
        </div>

        {/* =========================================================
            INTERACTIVE 3D SATELLITE MAP & CAMPUS TOWER EXPLORER
           ========================================================= */}
        <div className="hosp-map-explorer">
          <div className="hosp-map-top-bar">
            <div className="hosp-map-title-group">
              <div className="hosp-map-icon-badge">
                <Globe size={18} />
              </div>
              <div>
                <h3>Interactive 3D Satellite &amp; Location Explorer</h3>
                <p>
                  Select any Teztecch hospital below to inspect its 3D satellite view, road
                  route, or 3D floor-by-floor blueprint.
                </p>
              </div>
            </div>

            <div className="hosp-map-mode-switch">
              <button
                type="button"
                className={`hosp-mode-pill ${
                  explorerMode === 'satellite' ? 'active' : ''
                }`}
                onClick={() => setExplorerMode('satellite')}
              >
                <Globe size={14} /> 3D Satellite
              </button>
              <button
                type="button"
                className={`hosp-mode-pill ${
                  explorerMode === 'street' ? 'active' : ''
                }`}
                onClick={() => setExplorerMode('street')}
              >
                <MapPin size={14} /> Street Map
              </button>
              <button
                type="button"
                className={`hosp-mode-pill ${
                  explorerMode === 'tower3d' ? 'active' : ''
                }`}
                onClick={() => setExplorerMode('tower3d')}
              >
                <Box size={14} /> 3D Campus Floors
              </button>
            </div>
          </div>

          <div className="hosp-explorer-grid">
            {/* LEFT: CLICKABLE CAMPUS DIRECTORY LIST */}
            <div className="hosp-locator-list">
              {enrichedHospitals.map((hosp) => {
                const isActive = hosp.id === activeMapHosp.id;
                return (
                  <button
                    key={hosp.id}
                    type="button"
                    className={`hosp-locator-item ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      setSelectedMapHospId(hosp.id);
                      setSelectedFloorIdx(2);
                    }}
                  >
                    <div className="hosp-locator-item-top">
                      <span className="hosp-locator-city">{hosp.meta.shortName}</span>
                      <span className="hosp-locator-er">ER {hosp.meta.erWait}</span>
                    </div>
                    <div className="hosp-locator-addr">{hosp.address}</div>
                    <div className="hosp-locator-meta">
                      <span>{hosp.beds}</span>
                      <span>•</span>
                      <span>{hosp.meta.icuBeds}</span>
                      <span>•</span>
                      <span>★ {hosp.meta.rating}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* RIGHT: LIVE 3D SATELLITE MAP OR INTERACTIVE 3D ISOMETRIC TOWER */}
            <div className="hosp-map-stage">
              {explorerMode === 'tower3d' ? (
                <div className="tower3d-stage">
                  <div className="tower3d-visual-col">
                    <div className="tower3d-hint">
                      <Layers size={14} /> Click any floor slab to inspect departments
                    </div>
                    <div className="tower3d-stack">
                      {activeMapHosp.meta.floors.map((fl, idx) => (
                        <button
                          key={fl.level}
                          type="button"
                          className={`tower3d-floor ${
                            selectedFloorIdx === idx ? 'active' : ''
                          }`}
                          onClick={() => setSelectedFloorIdx(idx)}
                        >
                          <span className="tower3d-level-tag">{fl.level}</span>
                          <span className="tower3d-floor-name">{fl.title}</span>
                          <span className="tower3d-floor-beds">{fl.beds}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="tower3d-info-panel">
                    <span className="hospital-badge">
                      {activeMapHosp.meta.floors[selectedFloorIdx].level} •{' '}
                      {activeMapHosp.city}
                    </span>
                    <h4>{activeMapHosp.meta.floors[selectedFloorIdx].title}</h4>
                    <div className="tower3d-capacity">
                      <BedDouble size={16} />{' '}
                      {activeMapHosp.meta.floors[selectedFloorIdx].beds}
                    </div>
                    <p>{activeMapHosp.meta.floors[selectedFloorIdx].highlights}</p>
                    <div className="tower3d-quick-actions">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => openCampusModal(activeMapHosp, 'overview')}
                      >
                        Full Campus Details
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() =>
                          onOpenBooking({ hospital: activeMapHosp.name })
                        }
                      >
                        Book Visit
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="hosp-iframe-wrap">
                  <iframe
                    key={`${activeMapHosp.id}-${explorerMode}`}
                    title={`${activeMapHosp.name} Location Map`}
                    src={getMapEmbedUrl(activeMapHosp.meta.mapQuery, explorerMode)}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                  <div className="hosp-map-floating-badge">
                    <MapPin size={13} /> {activeMapHosp.meta.coords}
                  </div>
                </div>
              )}

              {/* BOTTOM LOCATION DETAILS & DIRECTIONS BAR */}
              <div className="hosp-map-info-bar">
                <div className="hosp-map-info-text">
                  <div className="hosp-map-info-name">{activeMapHosp.name}</div>
                  <div className="hosp-map-transit-row">
                    <span>
                      <Plane size={13} /> {activeMapHosp.meta.airport}
                    </span>
                    <span>
                      <Train size={13} /> {activeMapHosp.meta.railway}
                    </span>
                  </div>
                </div>

                <div className="hosp-map-info-actions">
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() =>
                      handleCopyAddress(
                        activeMapHosp.id,
                        `${activeMapHosp.name}, ${activeMapHosp.address}`
                      )
                    }
                  >
                    {copiedId === activeMapHosp.id ? (
                      <>
                        <Check size={14} /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={14} /> Copy Address
                      </>
                    )}
                  </button>
                  <a
                    href={getDirectionsUrl(activeMapHosp.meta.mapQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <Navigation size={14} /> Directions <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* REGION TABS, FACILITY FILTERS & CAMPUS SEARCH */}
        <div className="hosp-filters-wrap">
          <div className="tabs-row" style={{ marginBottom: 0 }}>
            {REGIONS.map((region) => (
              <button
                key={region}
                type="button"
                className={`tab-btn ${activeRegion === region ? 'active' : ''}`}
                onClick={() => setActiveRegion(region)}
              >
                {region}
              </button>
            ))}
          </div>

          <div className="spec-search-wrap">
            <Search size={16} className="spec-search-icon" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search city, campus, or speciality (e.g., Nagpur, Robotic, BMT)..."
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

        <div className="hosp-facility-chips">
          {FACILITY_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`hosp-fac-chip ${facilityFilter === f.id ? 'active' : ''}`}
              onClick={() => setFacilityFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* UPGRADED HOSPITAL CARDS GRID */}
        {visibleHospitals.length === 0 ? (
          <div className="spec-empty-state">
            <p>
              No hospital campus matched your filter. Reset filters to view all 6
              Pan-India facilities.
            </p>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                setActiveRegion('All');
                setFacilityFilter('all');
                setSearchTerm('');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="hospitals-grid">
            {visibleHospitals.map((hosp) => (
              <div key={hosp.id} className="hospital-card hospital-card-pro">
                <div
                  className="hospital-img-wrap hosp-img-clickable"
                  onClick={() => openCampusModal(hosp, 'overview')}
                >
                  <img src={hosp.image} alt={hosp.name} loading="lazy" />
                  <span className="hosp-region-tag">{hosp.region}</span>
                  <span className="hosp-card-rating">
                    <Star size={12} fill="#FFD43B" color="#FFD43B" /> {hosp.meta.rating}
                  </span>
                </div>

                <div className="hospital-card-body">
                  <div>
                    <div className="hosp-badges-row">
                      <span className="hospital-badge">{hosp.accreditation}</span>
                      {hosp.meta.hasRobotic && (
                        <span className="hosp-tech-badge">Robotic Suite</span>
                      )}
                    </div>

                    <h3
                      className="hosp-card-title"
                      onClick={() => openCampusModal(hosp, 'overview')}
                    >
                      {hosp.name}
                    </h3>

                    {/* Mini Capacity Row */}
                    <div className="hosp-capacity-strip">
                      <span>
                        <BedDouble size={13} /> {hosp.beds}
                      </span>
                      <span>
                        <Activity size={13} /> {hosp.meta.icuBeds}
                      </span>
                      <span>
                        <Sparkles size={13} /> {hosp.meta.modularOTs}
                      </span>
                    </div>

                    <div className="doctor-meta" style={{ marginBottom: 0 }}>
                      <div className="doctor-meta-row">
                        <MapPin size={15} /> <span>{hosp.address}</span>
                      </div>
                      <div className="doctor-meta-row">
                        <Phone size={15} /> <span>{hosp.phone}</span>
                      </div>
                    </div>
                  </div>

                  <div className="hosp-card-actions">
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => openCampusModal(hosp, 'map')}
                    >
                      <Navigation size={14} /> 3D Map
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      style={{ flex: 1 }}
                      onClick={() => openCampusModal(hosp, 'overview')}
                    >
                      Explore Campus <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* =========================================================
          COMPLETE HOSPITAL CAMPUS SUB-PAGE MODAL (5 STICKY TABS)
         ========================================================= */}
      {detailHosp && (
        <div className="modal-backdrop" onClick={() => setDetailHosp(null)}>
          <div
            className="modal-box modal-box-xl dept-page-modal"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Campus Hero Banner */}
            <div
              className="dept-hero-banner"
              style={{
                backgroundImage: `linear-gradient(108deg, rgba(0, 38, 37, 0.94) 0%, rgba(6, 78, 75, 0.84) 55%, rgba(0, 156, 149, 0.72) 100%), url("${detailHosp.image}")`,
              }}
            >
              <button
                type="button"
                className="modal-close dept-close-btn"
                onClick={() => setDetailHosp(null)}
                aria-label="Close hospital details"
              >
                <X size={18} />
              </button>

              <div className="dept-hero-top">
                <span className="dept-badge-yellow">{detailHosp.accreditation}</span>
                <span className="dept-badge-glass">{detailHosp.region}</span>
                <span className="dept-badge-glass">
                  <Star
                    size={12}
                    fill="#FFD43B"
                    color="#FFD43B"
                    style={{ marginRight: 4, verticalAlign: 'middle' }}
                  />
                  {detailHosp.meta.rating} ({detailHosp.meta.reviews} Reviews)
                </span>
              </div>

              <h2>{detailHosp.name}</h2>
              <p className="dept-hero-sub">{detailHosp.address}</p>

              <div className="dept-kpi-row">
                <div className="dept-kpi">
                  <BedDouble size={15} />
                  <span>{detailHosp.beds}</span>
                </div>
                <div className="dept-kpi">
                  <Activity size={15} />
                  <span>{detailHosp.meta.icuBeds}</span>
                </div>
                <div className="dept-kpi">
                  <Building2 size={15} />
                  <span>{detailHosp.meta.modularOTs}</span>
                </div>
                <div className="dept-kpi">
                  <Clock size={15} />
                  <span>24x7 ER Wait: {detailHosp.meta.erWait}</span>
                </div>
              </div>
            </div>

            {/* Sticky 5-Tab Campus Bar */}
            <div className="dept-tabs-bar">
              {[
                { id: 'overview', label: 'Overview & Facilities' },
                { id: 'map', label: '3D Map & Directions' },
                { id: 'tower', label: '3D Tower Guide' },
                {
                  id: 'doctors',
                  label: `Campus Specialists (${campusDoctors.length})`,
                },
                { id: 'rooms', label: 'Rooms & Tariffs' },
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

            {/* Campus Sub-Page Content */}
            <div className="modal-body dept-modal-body">
              {/* TAB 1: OVERVIEW & AMENITIES */}
              {detailTab === 'overview' && (
                <div className="dept-overview-grid">
                  <div className="dept-info-card">
                    <h4>
                      <Building2 size={17} color="#009C95" /> Campus Profile
                    </h4>
                    <p style={{ fontSize: '0.9rem', lineHeight: 1.7, marginBottom: 14 }}>
                      {detailHosp.meta.overview}
                    </p>
                    <h4 style={{ marginBottom: 10 }}>
                      <Stethoscope size={17} color="#009C95" /> Flagship Centres Here
                    </h4>
                    <div className="dept-conditions-grid">
                      {detailHosp.meta.centres.map((c) => (
                        <div key={c} className="dept-condition-pill">
                          {c}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="dept-info-card">
                    <h4>
                      <ShieldCheck size={17} color="#009C95" /> 24x7 Facilities &amp;
                      Patient Amenities
                    </h4>
                    <ul className="dept-check-list">
                      {detailHosp.meta.amenities.map((am) => (
                        <li key={am}>
                          <CheckCircle2 size={15} color="#009C95" /> <span>{am}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="dept-readiness-box">
                      <div>
                        <strong>24x7 Helpline:</strong> {detailHosp.phone}
                      </div>
                      <div>
                        <strong>GPS Coordinates:</strong> {detailHosp.meta.coords}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: 3D SATELLITE MAP & DIRECTIONS */}
              {detailTab === 'map' && (
                <div className="dept-info-card">
                  <div className="modal-map-controls">
                    <div>
                      <h4 style={{ marginBottom: 2 }}>
                        <Globe size={17} color="#009C95" /> Live Location &amp; 3D
                        Satellite View
                      </h4>
                      <div style={{ fontSize: '0.82rem', opacity: 0.82 }}>
                        {detailHosp.address} ({detailHosp.meta.coords})
                      </div>
                    </div>
                    <div className="hosp-map-mode-switch">
                      <button
                        type="button"
                        className={`hosp-mode-pill ${
                          modalMapMode === 'satellite' ? 'active' : ''
                        }`}
                        onClick={() => setModalMapMode('satellite')}
                      >
                        3D Satellite
                      </button>
                      <button
                        type="button"
                        className={`hosp-mode-pill ${
                          modalMapMode === 'street' ? 'active' : ''
                        }`}
                        onClick={() => setModalMapMode('street')}
                      >
                        Road Map
                      </button>
                    </div>
                  </div>

                  <div className="hosp-iframe-wrap hosp-iframe-modal">
                    <iframe
                      key={`${detailHosp.id}-${modalMapMode}`}
                      title={`${detailHosp.name} Interactive Map`}
                      src={getMapEmbedUrl(detailHosp.meta.mapQuery, modalMapMode)}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  </div>

                  <div className="modal-transit-grid">
                    <div className="dept-condition-pill">
                      <Plane size={15} color="#009C95" style={{ marginBottom: 4 }} />
                      <div style={{ fontSize: '0.76rem', opacity: 0.78 }}>Airport</div>
                      <div>{detailHosp.meta.airport}</div>
                    </div>
                    <div className="dept-condition-pill">
                      <Train size={15} color="#009C95" style={{ marginBottom: 4 }} />
                      <div style={{ fontSize: '0.76rem', opacity: 0.78 }}>
                        Railway / Metro
                      </div>
                      <div>{detailHosp.meta.railway}</div>
                    </div>
                  </div>

                  <div className="modal-map-footer-btns">
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() =>
                        handleCopyAddress(
                          `modal-${detailHosp.id}`,
                          `${detailHosp.name}, ${detailHosp.address}`
                        )
                      }
                    >
                      {copiedId === `modal-${detailHosp.id}` ? (
                        <>
                          <Check size={14} /> Address Copied
                        </>
                      ) : (
                        <>
                          <Copy size={14} /> Copy Full Address
                        </>
                      )}
                    </button>
                    <a
                      href={getDirectionsUrl(detailHosp.meta.mapQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <Navigation size={14} /> Launch Google Maps Directions{' '}
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              )}

              {/* TAB 3: INTERACTIVE 3D TOWER FLOOR GUIDE */}
              {detailTab === 'tower' && (
                <div className="tower3d-stage tower3d-stage-modal">
                  <div className="tower3d-visual-col">
                    <div className="tower3d-hint">
                      <Layers size={14} /> Click any floor to inspect departments
                    </div>
                    <div className="tower3d-stack">
                      {detailHosp.meta.floors.map((fl, idx) => (
                        <button
                          key={fl.level}
                          type="button"
                          className={`tower3d-floor ${
                            modalFloorIdx === idx ? 'active' : ''
                          }`}
                          onClick={() => setModalFloorIdx(idx)}
                        >
                          <span className="tower3d-level-tag">{fl.level}</span>
                          <span className="tower3d-floor-name">{fl.title}</span>
                          <span className="tower3d-floor-beds">{fl.beds}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="tower3d-info-panel">
                    <span className="hospital-badge">
                      {detailHosp.meta.floors[modalFloorIdx].level} • {detailHosp.city}
                    </span>
                    <h4>{detailHosp.meta.floors[modalFloorIdx].title}</h4>
                    <div className="tower3d-capacity">
                      <BedDouble size={16} />{' '}
                      {detailHosp.meta.floors[modalFloorIdx].beds}
                    </div>
                    <p>{detailHosp.meta.floors[modalFloorIdx].highlights}</p>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => {
                        const hospName = detailHosp.name;
                        setDetailHosp(null);
                        onOpenBooking({ hospital: hospName });
                      }}
                    >
                      <CalendarPlus size={14} /> Book Appointment on This Campus
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 4: CAMPUS SPECIALIST DOCTORS */}
              {detailTab === 'doctors' && (
                <div className="dept-doctors-grid">
                  {campusDoctors.map((doc) => (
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
                            {doc.speciality}
                          </div>
                          <div style={{ fontSize: '0.78rem', opacity: 0.82 }}>
                            {doc.designation}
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
                          onClick={() => {
                            const hospName = detailHosp.name;
                            setDetailHosp(null);
                            onOpenBooking({
                              doctor: doc.name,
                              speciality: doc.speciality,
                              hospital: hospName,
                            });
                          }}
                        >
                          <CalendarPlus size={14} /> Book Slot
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB 5: ROOMS & INDICATIVE TARIFFS */}
              {detailTab === 'rooms' && (
                <div className="dept-procedures-list">
                  {ROOM_TARIFFS.map((room) => (
                    <div key={room.type} className="dept-proc-row">
                      <div>
                        <h4 style={{ fontSize: '0.98rem', marginBottom: 4 }}>
                          {room.type}
                        </h4>
                        <div style={{ fontSize: '0.82rem', opacity: 0.84 }}>
                          {room.includes}
                        </div>
                      </div>
                      <div className="dept-cost-pill">{room.rate}</div>
                    </div>
                  ))}
                  <p className="dept-cost-note">
                    * Indicative per-day bed tariffs in INR. Cashless TPA, corporate
                    health panels, and CGHS/ECHS room entitlements are verified at our
                    admission desk.
                  </p>
                </div>
              )}

              {/* BOTTOM CAMPUS ACTION BAR */}
              <div className="dept-bottom-cta">
                <div>
                  <strong style={{ color: 'var(--tez-deep)' }}>
                    24x7 Campus Helpline: {detailHosp.phone}
                  </strong>
                  <div style={{ fontSize: '0.82rem', opacity: 0.85 }}>
                    Book OPD visits, preventive health checkups, or request treatment cost
                    estimates.
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => {
                      const hospName = detailHosp.name;
                      setDetailHosp(null);
                      onOpenBooking({
                        hospital: hospName,
                        type: 'Cost Estimate & Second Opinion',
                      });
                    }}
                  >
                    Get Cost Estimate
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      const hospName = detailHosp.name;
                      setDetailHosp(null);
                      onOpenBooking({ hospital: hospName });
                    }}
                  >
                    <CalendarPlus size={14} /> Book Campus Visit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}