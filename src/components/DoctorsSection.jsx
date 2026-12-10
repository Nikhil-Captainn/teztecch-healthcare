import React, { useMemo, useState } from 'react';
import {
  Building2,
  Award,
  Clock,
  CalendarPlus,
  Search,
  X,
  Star,
  GraduationCap,
  Briefcase,
  Languages,
  CheckCircle2,
  Video,
  MapPin,
  ShieldCheck,
  BookOpen,
  Stethoscope,
  Heart,
  ThumbsUp,
  ArrowRight,
  Users,
  Calendar,
  Sparkles,
  FileText,
} from 'lucide-react';
import { DOCTORS, HOSPITALS, SPECIALITIES } from '../data/mockData';

// Deep portfolio data mapped cleanly to each doctor ID in mockData.js
const DOCTOR_PORTFOLIOS = {
  'doc-1': {
    qualification: 'MBBS, MD (Medicine), DM (Cardiology), FACC',
    regNo: 'MMC-2004-48219',
    rating: 4.9,
    reviewCount: 428,
    proceduresCount: '12,500+ Cardiac Procedures',
    patientsCount: '48,000+ Patients Treated',
    availableToday: true,
    videoConsult: true,
    expYears: 22,
    languages: ['English', 'Hindi', 'Marathi'],
    opdDays: 'Mon – Sat',
    opdTimings: '09:30 AM – 06:30 PM',
    chamber: 'Wing A, 2nd Floor, Heart Institute, Nagpur HQ',
    bio: 'Dr. Ashutosh Deshmukh is one of Central India’s foremost interventional cardiologists, recognised for complex radial angioplasties, structural heart interventions, and leading Nagpur’s rapid Green Corridor cardiac transplant response unit.',
    philosophy:
      'Preventive cardiac care and transparent communication save just as many lives as emergency cath-lab interventions.',
    expertise: [
      'Complex Coronary Angioplasty (CHIP & CTO)',
      'TAVR / Structural Valve Interventions',
      'Pacemaker, CRT-D & ICD Implantation',
      '24x7 Primary PCI for Acute Heart Attack',
      'Heart Failure & Preventive Lipidology',
      'Intravascular Ultrasound (IVUS) & OCT Guided Stenting',
    ],
    education: [
      {
        year: '2008',
        degree: 'Fellowship in Interventional Cardiology (FACC)',
        institute: 'Cleveland Clinic Heart & Vascular Institute, USA',
      },
      {
        year: '2006',
        degree: 'DM – Cardiology (Gold Medallist)',
        institute: 'All India Institute of Medical Sciences (AIIMS), New Delhi',
      },
      {
        year: '2003',
        degree: 'MD – General Medicine',
        institute: 'Seth GS Medical College & KEM Hospital, Mumbai',
      },
      {
        year: '1999',
        degree: 'MBBS',
        institute: 'Government Medical College (GMC), Nagpur',
      },
    ],
    career: [
      {
        period: '2018 – Present',
        role: 'Director – Interventional Cardiology',
        org: 'Teztecch Memorial Super-Speciality Hospital, Nagpur',
      },
      {
        period: '2012 – 2018',
        role: 'Senior Consultant Cardiologist & Cath Lab Head',
        org: 'Asian Heart & Vascular Institute, Mumbai',
      },
      {
        period: '2008 – 2012',
        role: 'Consultant Interventional Cardiologist',
        org: 'Escorts Heart Research Centre, New Delhi',
      },
    ],
    awards: [
      'Vidarbha Chikitsa Ratna Award for Green Corridor Cardiac Care (2025)',
      'Best Complex Angioplasty Case Presentation – CSI National Annual Meet (2022)',
      'Fellow of the American College of Cardiology (FACC) & European Society of Cardiology (FESC)',
    ],
    memberships: [
      'Cardiological Society of India (CSI)',
      'American College of Cardiology (ACC)',
      'Society for Cardiovascular Angiography & Interventions (SCAI)',
    ],
    publications: [
      {
        year: '2025',
        title: 'Radial-First Primary PCI Outcomes in Tier-2 Indian Metros: A 5-Year Registry',
        journal: 'Indian Heart Journal',
      },
      {
        year: '2023',
        title: 'IVUS-Guided Left Main Bifurcation Stenting: Long-Term Patency & Safety',
        journal: 'Journal of Invasive Cardiology',
      },
    ],
    reviews: [
      {
        patient: 'Suresh Deshpande',
        date: 'Nov 2026',
        rating: 5,
        treatment: 'Coronary Angioplasty',
        comment:
          'Brought my father during an emergency chest pain episode. Dr. Deshmukh cleared a 95% blockage within 35 minutes and explained every angiogram frame patiently.',
      },
      {
        patient: 'Pranjal Joshi',
        date: 'Oct 2026',
        rating: 5,
        treatment: 'Preventive Cardiac Review',
        comment:
          'Never prescribes unnecessary tests or procedures. His lifestyle and medication plan brought my blood pressure and LDL completely under control.',
      },
    ],
  },
  'doc-2': {
    qualification: 'MBBS, MD (Medicine), DM (Neurology), FINR',
    regNo: 'DMC-2007-31904',
    rating: 4.9,
    reviewCount: 315,
    proceduresCount: '4,800+ Stroke & Neuro Interventions',
    patientsCount: '32,000+ Patients Treated',
    availableToday: true,
    videoConsult: true,
    expYears: 18,
    languages: ['English', 'Hindi', 'Punjabi'],
    opdDays: 'Mon – Sat',
    opdTimings: '09:00 AM – 05:30 PM',
    chamber: 'Tower B, 4th Floor, Neurosciences Wing, Gurugram',
    bio: 'Dr. Jyoti Bala Sharma heads the 24x7 Acute Stroke & Movement Disorder unit at Teztecch Research Institute, Gurugram. She specialises in Golden Hour thrombolysis, intractable epilepsy, and Deep Brain Stimulation programming.',
    philosophy:
      'In neurology, time is brain. Early recognition and structured neuro-rehab restore independence and dignity.',
    expertise: [
      'Acute Stroke Thrombolysis & Thrombectomy Coordination',
      'Refractory Epilepsy & Video-EEG Diagnostics',
      'Parkinson’s Disease & Deep Brain Stimulation (DBS)',
      'Chronic Migraine & Botox Headache Therapy',
      'Autoimmune Neuropathy & Multiple Sclerosis',
      'Memory, Dementia & Sleep Neurology Clinic',
    ],
    education: [
      {
        year: '2011',
        degree: 'Clinical Fellowship in Stroke & Neuro-Critical Care',
        institute: 'University of Calgary, Canada',
      },
      {
        year: '2009',
        degree: 'DM – Neurology',
        institute: 'NIMHANS, Bengaluru',
      },
      {
        year: '2006',
        degree: 'MD – General Medicine',
        institute: 'Maulana Azad Medical College (MAMC), New Delhi',
      },
      {
        year: '2002',
        degree: 'MBBS',
        institute: 'Lady Hardinge Medical College, New Delhi',
      },
    ],
    career: [
      {
        period: '2019 – Present',
        role: 'Senior Consultant – Neurology & Stroke Lead',
        org: 'Teztecch Research Institute, Gurugram',
      },
      {
        period: '2012 – 2019',
        role: 'Consultant Neurologist',
        org: 'Medanta & Artemis Neurosciences, NCR',
      },
    ],
    awards: [
      'National Stroke Champion Excellence Award – Indian Stroke Association (2024)',
      'Young Neurologist Research Grant – World Federation of Neurology (2018)',
    ],
    memberships: [
      'Indian Academy of Neurology (IAN)',
      'Indian Stroke Association (ISA)',
      'American Academy of Neurology (AAN)',
    ],
    publications: [
      {
        year: '2025',
        title: 'Reducing Door-to-Needle Time Under 25 Minutes Using Pre-Hospital Stroke Alerts',
        journal: 'Annals of Indian Academy of Neurology',
      },
      {
        year: '2022',
        title: 'Long-Term Quality of Life Following Subthalamic DBS in Indian Parkinson’s Patients',
        journal: 'Neurology India',
      },
    ],
    reviews: [
      {
        patient: 'Ritu Verma',
        date: 'Nov 2026',
        rating: 5,
        treatment: 'Stroke Recovery',
        comment:
          'Her swift clot-busting protocol saved my mother from permanent paralysis. Calm, thorough, and genuinely compassionate.',
      },
      {
        patient: 'Karan Mehta',
        date: 'Sep 2026',
        rating: 5,
        treatment: 'Chronic Migraine',
        comment:
          'After 6 years of severe migraines, her targeted preventive protocol reduced my episodes by 90% in three months.',
      },
    ],
  },
  'doc-3': {
    qualification: 'MBBS, MD (Medicine), DM (Clinical Haematology)',
    regNo: 'MMC-2005-29412',
    rating: 4.9,
    reviewCount: 512,
    proceduresCount: '1,600+ Bone Marrow Transplants',
    patientsCount: '29,500+ Oncology Consults',
    availableToday: false,
    videoConsult: true,
    expYears: 20,
    languages: ['English', 'Hindi', 'Marathi', 'Gujarati'],
    opdDays: 'Mon – Fri',
    opdTimings: '10:30 AM – 05:00 PM',
    chamber: 'Level 3, Comprehensive Cancer & BMT Wing, Mulund',
    bio: 'Dr. Rahul Bhargava is a pioneer in haplo-identical Bone Marrow Transplantation, CAR-T cell immunotherapy, and precision molecular haematology, leading multidisciplinary Tumour Boards for complex blood and solid cancers.',
    philosophy:
      'Every cancer patient deserves evidence-backed precision therapy paired with honest family counselling at every stage.',
    expertise: [
      'Autologous & Allogeneic Bone Marrow Transplant (BMT)',
      'CAR-T Cell Therapy & Targeted Immunotherapy',
      'Leukaemia, Lymphoma & Multiple Myeloma',
      'Aplastic Anaemia & Thalassemia Cure Protocols',
      'Genomic Precision Oncology & Liquid Biopsy',
      'Multidisciplinary Tumour Board Second Opinions',
    ],
    education: [
      {
        year: '2010',
        degree: 'Visiting Fellowship in Stem Cell Transplant & CAR-T',
        institute: 'Vancouver General Hospital, Canada',
      },
      {
        year: '2008',
        degree: 'DM – Clinical Haematology',
        institute: 'All India Institute of Medical Sciences (AIIMS), New Delhi',
      },
      {
        year: '2004',
        degree: 'MD – Internal Medicine',
        institute: 'GR Medical College, Gwalior',
      },
    ],
    career: [
      {
        period: '2017 – Present',
        role: 'Principal Director – Haematology & BMT',
        org: 'Teztecch Multi-Speciality Hospital, Mulund',
      },
      {
        period: '2010 – 2017',
        role: 'Head of Haematology & Stem Cell Transplant',
        org: 'Tata Memorial & Regional Cancer Centres, Western India',
      },
    ],
    awards: [
      'Healthcare Pioneer Award in Stem Cell Transplantation (2025)',
      'Published 90+ Indexed International Research Papers in Blood & Bone Marrow Journals',
    ],
    memberships: [
      'Indian Society of Haematology & Blood Transfusion (ISHBT)',
      'American Society of Hematology (ASH)',
      'European Society for Blood and Marrow Transplantation (EBMT)',
    ],
    publications: [
      {
        year: '2026',
        title: 'Indigenous CAR-T Cell Immunotherapy Outcomes in Relapsed B-Cell Lymphoma',
        journal: 'Lancet Regional Health – Southeast Asia',
      },
      {
        year: '2024',
        title: 'Cost-Effective Haplo-Identical BMT Protocols in Resource-Optimised Centres',
        journal: 'Bone Marrow Transplantation',
      },
    ],
    reviews: [
      {
        patient: 'Nitin Sawant',
        date: 'Nov 2026',
        rating: 5,
        treatment: 'Bone Marrow Transplant',
        comment:
          'Dr. Bhargava and his BMT nursing team gave my brother a second life. His optimism and clarity kept our whole family strong.',
      },
      {
        patient: 'Shraddha Nair',
        date: 'Oct 2026',
        rating: 5,
        treatment: 'Tumour Board Second Opinion',
        comment:
          'Booked a video second opinion from Pune—his genomic report review helped us avoid aggressive chemo and switch to targeted therapy.',
      },
    ],
  },
  'doc-4': {
    qualification: 'MBBS, MS (Orthopaedics), MCh (Ortho), Robotic Arthroplasty Fellow',
    regNo: 'MMC-2010-61042',
    rating: 4.8,
    reviewCount: 289,
    proceduresCount: '5,400+ Joint & Arthroscopy Surgeries',
    patientsCount: '24,000+ Patients Treated',
    availableToday: true,
    videoConsult: true,
    expYears: 15,
    languages: ['English', 'Hindi', 'Marathi'],
    opdDays: 'Mon – Sat',
    opdTimings: '10:00 AM – 05:30 PM',
    chamber: 'Wing C, 1st Floor, Robotic Ortho Suite, Nagpur HQ',
    bio: 'Dr. Ananya Kulkarni leads the Robotic Joint Replacement & Sports Injury division in Nagpur. Known for sub-millimetre robotic bilateral knee replacements and rapid same-day mobilisation protocols.',
    philosophy:
      'Surgery succeeds when a patient walks pain-free back into the activities they love—not just on an X-ray.',
    expertise: [
      'CT-Guided Robotic Total & Partial Knee Replacement',
      'Minimally Invasive Total Hip Arthroplasty',
      'ACL / PCL & Meniscus Keyhole Sports Arthroscopy',
      'Complex Revision Joint Replacement',
      'Shoulder Rotator Cuff & Instability Repair',
      'Rapid-Recovery ERAS Physiotherapy Protocols',
    ],
    education: [
      {
        year: '2015',
        degree: 'Fellowship in Robotic Joint Replacement & Arthroscopy',
        institute: 'Endo-Klinik, Hamburg, Germany',
      },
      {
        year: '2013',
        degree: 'MS – Orthopaedics',
        institute: 'Grant Government Medical College & JJ Hospital, Mumbai',
      },
      {
        year: '2009',
        degree: 'MBBS',
        institute: 'Government Medical College (GMC), Nagpur',
      },
    ],
    career: [
      {
        period: '2020 – Present',
        role: 'Head – Robotic Joint Replacement & Sports Injury',
        org: 'Teztecch Memorial Super-Speciality Hospital, Nagpur',
      },
      {
        period: '2015 – 2020',
        role: 'Consultant Orthopaedic & Joint Surgeon',
        org: 'Sancheti Institute for Orthopaedics & Rehab, Pune',
      },
    ],
    awards: [
      'Maharashtra Orthopaedic Excellence Honour for Robotic Arthroplasty (2024)',
      'Gold Medal – Western India Orthopaedic Trauma Symposium (2019)',
    ],
    memberships: [
      'Indian Orthopaedic Association (IOA)',
      'Indian Society of Hip & Knee Surgeons (ISHKS)',
      'International Society of Arthroscopy (ISAKOS)',
    ],
    publications: [
      {
        year: '2025',
        title: 'Same-Day Ambulation Outcomes in Robotic Bilateral Total Knee Replacement',
        journal: 'Journal of Arthroplasty Asia',
      },
    ],
    reviews: [
      {
        patient: 'Meera Deshpande',
        date: 'Nov 2026',
        rating: 5,
        treatment: 'Robotic Bilateral Knee Replacement',
        comment:
          'Walked within 24 hours with almost zero pain! Dr. Ananya checked on my physiotherapy sessions personally.',
      },
      {
        patient: 'Rohan Wagh',
        date: 'Oct 2026',
        rating: 5,
        treatment: 'ACL Sports Tear',
        comment:
          'Back to running 5 km within 6 months after arthroscopic ACL reconstruction. Extremely detailed rehab plan.',
      },
    ],
  },
  'doc-5': {
    qualification: 'MBBS, MD (Medicine), DM (Nephrology), DNB, FISN',
    regNo: 'DMC-2000-14928',
    rating: 4.9,
    reviewCount: 470,
    proceduresCount: '1,850+ Kidney Transplants',
    patientsCount: '55,000+ Renal Consults',
    availableToday: true,
    videoConsult: true,
    expYears: 25,
    languages: ['English', 'Hindi'],
    opdDays: 'Mon – Sat',
    opdTimings: '09:00 AM – 03:30 PM',
    chamber: 'Level 2, Institute of Renal Sciences, New Delhi',
    bio: 'Dr. Sanjeev Gulati is Chairman of Nephrology & Kidney Transplant with over 25 years of experience spanning ABO-incompatible kidney transplants, paediatric nephrology, and early diabetic kidney disease reversal.',
    philosophy:
      'Preserving native kidney function through early screening is our first goal; when transplant is needed, precision immunology delivers decades of healthy life.',
    expertise: [
      'ABO-Incompatible & Swap Kidney Transplants',
      'Chronic Kidney Disease (CKD) Progression Control',
      'Diabetic & Hypertensive Nephropathy',
      'Glomerulonephritis & Autoimmune Renal Disorders',
      'High-Flux Haemodialysis & Home Peritoneal Dialysis',
      'Paediatric & Critical Care Nephrology (CRRT)',
    ],
    education: [
      {
        year: '2003',
        degree: 'Clinical Fellowship in Nephrology & Transplantation',
        institute: 'McMaster University, Hamilton, Canada',
      },
      {
        year: '1999',
        degree: 'DM – Nephrology',
        institute: 'PGIMER, Chandigarh',
      },
      {
        year: '1995',
        degree: 'MD – Internal Medicine',
        institute: 'AIIMS, New Delhi',
      },
    ],
    career: [
      {
        period: '2016 – Present',
        role: 'Chairman – Nephrology & Kidney Transplant',
        org: 'Teztecch Heart & Trauma Institute, New Delhi',
      },
      {
        period: '2004 – 2016',
        role: 'Professor & Senior Consultant Nephrologist',
        org: 'SGPGI Lucknow & Leading NCR Transplant Centres',
      },
    ],
    awards: [
      'President’s Medal for Distinguished Service in Renal Transplantation (2023)',
      'Fellow of the International Society of Nephrology (FISN)',
    ],
    memberships: [
      'Indian Society of Nephrology (ISN)',
      'Indian Society of Organ Transplantation (ISOT)',
      'American Society of Nephrology (ASN)',
    ],
    publications: [
      {
        year: '2025',
        title: '10-Year Graft Survival in ABO-Incompatible Living Donor Kidney Transplants',
        journal: 'Kidney International Reports',
      },
    ],
    reviews: [
      {
        patient: 'Ravinder Kumar Kataria',
        date: 'Nov 2026',
        rating: 5,
        treatment: 'Kidney Transplant',
        comment:
          'Dr. Gulati guided our family through every HLA match test and post-transplant medicine with unmatched clarity and warmth.',
      },
      {
        patient: 'Anil Sharma',
        date: 'Oct 2026',
        rating: 5,
        treatment: 'CKD Stage 3 Management',
        comment:
          'Stabilised my creatinine levels for over 3 years without needing dialysis. Truly one of the finest nephrologists in India.',
      },
    ],
  },
  'doc-6': {
    qualification: 'MBBS, MD (Pulmonary Medicine), DM (Pulmonary & Critical Care), EDARM',
    regNo: 'WBMC-2011-72814',
    rating: 4.8,
    reviewCount: 234,
    proceduresCount: '3,900+ EBUS & Bronchoscopies',
    patientsCount: '21,000+ Respiratory Visits',
    availableToday: false,
    videoConsult: true,
    expYears: 14,
    languages: ['English', 'Hindi', 'Bengali'],
    opdDays: 'Mon – Sat',
    opdTimings: '11:00 AM – 06:30 PM',
    chamber: 'East Wing, 3rd Floor, Pulmonology & Sleep Lab, Kolkata',
    bio: 'Dr. Subhajit Sen is an interventional pulmonologist and sleep medicine specialist experienced in EBUS-TBNA biopsies, severe asthma biologics, interstitial lung disease (ILD), and advanced ICU ECMO respiratory support.',
    philosophy:
      'Clean diagnostics—spirometry, sleep profiling, and minimally invasive EBUS—remove guesswork from chronic breathing disorders.',
    expertise: [
      'Endobronchial Ultrasound (EBUS) & Cryobiopsy',
      'Severe Asthma, COPD & Biologic Therapies',
      'Obstructive Sleep Apnoea & CPAP Titration',
      'Interstitial Lung Disease (ILD) & Lung Fibrosis',
      'ECMO & ARDS Critical Respiratory Care',
      'Pleural Thoracoscopy & Allergy Desensitisation',
    ],
    education: [
      {
        year: '2016',
        degree: 'European Diploma in Adult Respiratory Medicine (EDARM)',
        institute: 'European Respiratory Society (ERS)',
      },
      {
        year: '2015',
        degree: 'DM – Pulmonary & Critical Care Medicine',
        institute: 'Christian Medical College (CMC), Vellore',
      },
      {
        year: '2011',
        degree: 'MD – Pulmonary Medicine',
        institute: 'Medical College & Hospital, Kolkata',
      },
    ],
    career: [
      {
        period: '2019 – Present',
        role: 'Senior Consultant – Respiratory & Sleep Medicine',
        org: 'Teztecch Hospital & Kidney Institute, Kolkata',
      },
      {
        period: '2015 – 2019',
        role: 'Consultant Interventional Pulmonologist',
        org: 'Apollo & Medica Superspecialty, Kolkata',
      },
    ],
    awards: [
      'Eastern India Chest Excellence Award for Interventional EBUS (2024)',
      'Best Clinical Paper – NAPCON National Pulmonary Conference (2021)',
    ],
    memberships: [
      'Indian Chest Society (ICS)',
      'European Respiratory Society (ERS)',
      'Indian Sleep Disorders Association (ISDA)',
    ],
    publications: [
      {
        year: '2025',
        title: 'Diagnostic Yield of EBUS-TBNA Combined with Cryobiopsy in Mediastinal Lesions',
        journal: 'Lung India',
      },
    ],
    reviews: [
      {
        patient: 'Debashish Roy',
        date: 'Nov 2026',
        rating: 5,
        treatment: 'Sleep Apnoea & Snoring',
        comment:
          'Home sleep study and CPAP setup transformed my energy levels within two weeks. Very thorough doctor.',
      },
      {
        patient: 'Mousumi Chatterjee',
        date: 'Oct 2026',
        rating: 5,
        treatment: 'Allergic Asthma',
        comment:
          'Explained proper inhaler technique and triggers instead of giving heavy steroids. Breathing freely again.',
      },
    ],
  },
};

const QUICK_CHIPS = [
  { id: 'all', label: 'All Specialists' },
  { id: 'today', label: 'Available Today' },
  { id: 'video', label: 'Video Consult Ready' },
  { id: 'senior', label: '20+ Yrs Senior Directors' },
];

// Build next 5 calendar dates dynamically for the Schedule tab
function getUpcomingDays() {
  const days = [];
  const weekdayFmt = new Intl.DateTimeFormat('en-IN', { weekday: 'short' });
  const dayFmt = new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short' });
  for (let i = 0; i < 5; i += 1) {
    const d = new Date(Date.now() + i * 86400000);
    days.push({
      iso: d.toISOString().split('T')[0],
      label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : weekdayFmt.format(d),
      dateText: dayFmt.format(d),
    });
  }
  return days;
}

export default function DoctorsSection({ onOpenBooking }) {
  const [search, setSearch] = useState('');
  const [selectedSpec, setSelectedSpec] = useState('All');
  const [selectedHospital, setSelectedHospital] = useState('All');
  const [quickFilter, setQuickFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recommended');

  // Shortlisted doctors (persisted cleanly in component state)
  const [shortlistedIds, setShortlistedIds] = useState([]);

  // Full Doctor Portfolio Sub-Page Modal state
  const [activeDoctor, setActiveDoctor] = useState(null);
  const [portfolioTab, setPortfolioTab] = useState('about');

  // Interactive Schedule picker inside Portfolio
  const upcomingDays = useMemo(() => getUpcomingDays(), []);
  const [pickedDate, setPickedDate] = useState(() => getUpcomingDays()[0].iso);
  const [pickedSlot, setPickedSlot] = useState('');
  const [consultMode, setConsultMode] = useState('In-Person Consultation');

  const enrichedDoctors = useMemo(() => {
    return DOCTORS.map((doc) => ({
      ...doc,
      portfolio: DOCTOR_PORTFOLIOS[doc.id] || DOCTOR_PORTFOLIOS['doc-1'],
    }));
  }, []);

  const filteredDoctors = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = enrichedDoctors.filter((doc) => {
      const p = doc.portfolio;
      const matchesSearch =
        !q ||
        doc.name.toLowerCase().includes(q) ||
        doc.designation.toLowerCase().includes(q) ||
        doc.speciality.toLowerCase().includes(q) ||
        doc.hospital.toLowerCase().includes(q) ||
        p.qualification.toLowerCase().includes(q) ||
        p.expertise.some((ex) => ex.toLowerCase().includes(q));

      const matchesSpec = selectedSpec === 'All' || doc.speciality === selectedSpec;
      const matchesHospital =
        selectedHospital === 'All' || doc.hospital === selectedHospital;

      const matchesQuick =
        quickFilter === 'all' ||
        (quickFilter === 'today' && p.availableToday) ||
        (quickFilter === 'video' && p.videoConsult) ||
        (quickFilter === 'senior' && p.expYears >= 20);

      return matchesSearch && matchesSpec && matchesHospital && matchesQuick;
    });

    if (sortBy === 'experience') {
      return [...list].sort((a, b) => b.portfolio.expYears - a.portfolio.expYears);
    }
    if (sortBy === 'fee-low') {
      return [...list].sort((a, b) => a.fee - b.fee);
    }
    if (sortBy === 'rating') {
      return [...list].sort(
        (a, b) =>
          b.portfolio.rating - a.portfolio.rating ||
          b.portfolio.reviewCount - a.portfolio.reviewCount
      );
    }
    return list;
  }, [enrichedDoctors, search, selectedSpec, selectedHospital, quickFilter, sortBy]);

  const openPortfolio = (doc, initialTab = 'about') => {
    setActiveDoctor(doc);
    setPortfolioTab(initialTab);
    setPickedDate(upcomingDays[0].iso);
    setPickedSlot(doc.slots[0] || '10:00 AM');
    setConsultMode('In-Person Consultation');
  };

  const toggleShortlist = (docId) => {
    setShortlistedIds((prev) =>
      prev.includes(docId) ? prev.filter((id) => id !== docId) : [...prev, docId]
    );
  };

  const resetAllFilters = () => {
    setSearch('');
    setSelectedSpec('All');
    setSelectedHospital('All');
    setQuickFilter('all');
    setSortBy('recommended');
  };

  return (
    <section id="doctors" className="section section-grey">
      <div className="container">
        {/* SECTION HEADER + CLINICAL LEADERSHIP METRICS */}
        <div className="section-header doc-section-header">
          <div>
            <span className="section-eyebrow">Clinical Leadership &amp; Portfolios</span>
            <h2 className="section-title">Find a Specialist Doctor</h2>
            <p className="section-sub">
              Explore full doctor portfolios—credentials, surgical experience, published
              research, verified patient reviews, and live OPD slot availability.
            </p>
          </div>

          <div className="spec-header-stats">
            <div className="spec-mini-stat">
              <strong>400+</strong>
              <span>Senior Specialists</span>
            </div>
            <div className="spec-mini-stat">
              <strong>4.9 ★</strong>
              <span>Patient Satisfaction</span>
            </div>
            <div className="spec-mini-stat">
              <strong>{shortlistedIds.length}</strong>
              <span>Saved Doctors</span>
            </div>
          </div>
        </div>

        {/* ADVANCED SEARCH, FILTER & SORT BAR */}
        <div className="filter-bar doc-filter-bar">
          <div className="doc-search-input-wrap">
            <Search size={16} className="doc-search-icon" />
            <input
              type="text"
              className="filter-input doc-search-field"
              placeholder="Search doctor, degree (DM/MCh), skill (Robotic, BMT, Stroke)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button
                type="button"
                className="doc-search-clear"
                onClick={() => setSearch('')}
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <select
            className="filter-select"
            value={selectedSpec}
            onChange={(e) => setSelectedSpec(e.target.value)}
          >
            <option value="All">All Specialities</option>
            {SPECIALITIES.map((s) => (
              <option key={s.id} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>

          <select
            className="filter-select"
            value={selectedHospital}
            onChange={(e) => setSelectedHospital(e.target.value)}
          >
            <option value="All">All Hospitals</option>
            {HOSPITALS.map((h) => (
              <option key={h.id} value={h.name}>
                {h.city} – {h.name.split(',')[0]}
              </option>
            ))}
          </select>

          <select
            className="filter-select doc-sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="recommended">Sort: Recommended</option>
            <option value="experience">Most Experienced</option>
            <option value="rating">Highest Rated</option>
            <option value="fee-low">Fee: Low to High</option>
          </select>
        </div>

        {/* QUICK AVAILABILITY CHIPS + RESULTS COUNT */}
        <div className="doc-quick-bar">
          <div className="doc-quick-chips">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip.id}
                type="button"
                className={`tab-btn ${quickFilter === chip.id ? 'active' : ''}`}
                onClick={() => setQuickFilter(chip.id)}
              >
                {chip.label}
              </button>
            ))}
          </div>
          <div className="doc-results-meta">
            Showing <strong>{filteredDoctors.length}</strong> of {DOCTORS.length}{' '}
            featured specialists
          </div>
        </div>

        {/* DOCTORS PORTFOLIO CARDS GRID */}
        {filteredDoctors.length === 0 ? (
          <div className="spec-empty-state">
            <p>
              No specialist doctors match your current filter criteria. Try resetting your
              search or speciality filter.
            </p>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={resetAllFilters}
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="doctors-grid">
            {filteredDoctors.map((doc) => {
              const p = doc.portfolio;
              const isSaved = shortlistedIds.includes(doc.id);
              return (
                <div key={doc.id} className="doctor-card doctor-card-pro">
                  <div>
                    {/* Top Row: Avatar + Badges + Save Button */}
                    <div className="doc-card-top-bar">
                      <span
                        className={`doc-avail-badge ${
                          p.availableToday ? 'today' : 'tomorrow'
                        }`}
                      >
                        <span className="doc-avail-dot" />
                        {p.availableToday ? 'Available Today' : 'Next Available Tomorrow'}
                      </span>

                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span className="doc-rating-pill">
                          <Star size={12} fill="#FFD43B" color="#FFD43B" /> {p.rating} (
                          {p.reviewCount})
                        </span>
                        <button
                          type="button"
                          className={`doc-save-btn ${isSaved ? 'saved' : ''}`}
                          onClick={() => toggleShortlist(doc.id)}
                          title={isSaved ? 'Remove from saved' : 'Save doctor'}
                          aria-label="Save doctor"
                        >
                          <Heart
                            size={15}
                            fill={isSaved ? 'currentColor' : 'none'}
                          />
                        </button>
                      </div>
                    </div>

                    {/* Doctor Identity */}
                    <div
                      className="doctor-top doc-clickable-head"
                      onClick={() => openPortfolio(doc, 'about')}
                    >
                      <div className="doctor-photo-wrap doc-photo-pro">
                        <img src={doc.photo} alt={doc.name} loading="lazy" />
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <h3 style={{ fontSize: '1.1rem', marginBottom: 2 }}>
                          {doc.name}
                        </h3>
                        <div className="doc-spec-label">{doc.speciality}</div>
                        <div className="doc-qual-text">{p.qualification}</div>
                      </div>
                    </div>

                    <p className="doc-desig-text">{doc.designation}</p>

                    {/* Key Clinical Metadata */}
                    <div className="doctor-meta">
                      <div className="doctor-meta-row">
                        <Building2 size={15} /> <span>{doc.hospital}</span>
                      </div>
                      <div className="doctor-meta-row">
                        <Award size={15} />{' '}
                        <span>
                          {doc.experience} • {p.proceduresCount}
                        </span>
                      </div>
                      <div className="doctor-meta-row">
                        <Languages size={15} />{' '}
                        <span>Speaks: {p.languages.join(', ')}</span>
                      </div>
                    </div>

                    {/* Top 2 Expertise Chips */}
                    <div className="doc-skill-tags">
                      {p.expertise.slice(0, 2).map((skill) => (
                        <span key={skill} className="doc-skill-chip">
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Quick Clickable Slots */}
                    <div className="doc-quick-slots-wrap">
                      <div className="doc-quick-slots-label">
                        <Clock size={13} /> Next Slots (click to book):
                      </div>
                      <div className="doc-quick-slots">
                        {doc.slots.slice(0, 3).map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            className="doc-slot-chip"
                            onClick={() =>
                              onOpenBooking({
                                doctor: doc.name,
                                speciality: doc.speciality,
                                hospital: doc.hospital,
                                slot,
                              })
                            }
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="doctor-footer doc-footer-pro">
                    <div>
                      <div style={{ fontSize: '0.73rem', opacity: 0.78 }}>
                        OPD / Video Fee
                      </div>
                      <div className="fee-text">₹{doc.fee}</div>
                    </div>

                    <div className="doc-footer-btns">
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => openPortfolio(doc, 'about')}
                      >
                        Full Portfolio
                      </button>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => openPortfolio(doc, 'schedule')}
                      >
                        <CalendarPlus size={14} /> Book
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* =========================================================
          COMPLETE DOCTOR PORTFOLIO SUB-PAGE MODAL (5 TABS)
         ========================================================= */}
      {activeDoctor && (
        <div className="modal-backdrop" onClick={() => setActiveDoctor(null)}>
          <div
            className="modal-box modal-box-xl doc-portfolio-modal"
            onClick={(e) => e.stopPropagation()}
          >
            {/* PORTFOLIO HERO HEADER */}
            <div className="doc-portfolio-hero">
              <button
                type="button"
                className="modal-close dept-close-btn"
                onClick={() => setActiveDoctor(null)}
                aria-label="Close doctor portfolio"
              >
                <X size={18} />
              </button>

              <div className="doc-portfolio-hero-grid">
                <div className="doc-portfolio-portrait-col">
                  <div className="doc-portfolio-photo">
                    <img src={activeDoctor.photo} alt={activeDoctor.name} />
                  </div>
                  <span className="doc-verified-pill">
                    <ShieldCheck size={13} /> Verified Specialist
                  </span>
                </div>

                <div className="doc-portfolio-info-col">
                  <div className="doc-portfolio-badges">
                    <span className="dept-badge-yellow">
                      {activeDoctor.speciality}
                    </span>
                    <span className="dept-badge-glass">
                      Reg: {activeDoctor.portfolio.regNo}
                    </span>
                    <span className="dept-badge-glass">
                      <Star
                        size={12}
                        fill="#FFD43B"
                        color="#FFD43B"
                        style={{ marginRight: 4, verticalAlign: 'middle' }}
                      />
                      {activeDoctor.portfolio.rating} (
                      {activeDoctor.portfolio.reviewCount} Reviews)
                    </span>
                  </div>

                  <h2>{activeDoctor.name}</h2>
                  <div className="doc-portfolio-qual">
                    {activeDoctor.portfolio.qualification}
                  </div>
                  <p className="doc-portfolio-desig">
                    {activeDoctor.designation} • {activeDoctor.hospital}
                  </p>

                  {/* 4 Key Portfolio Metrics */}
                  <div className="doc-portfolio-kpis">
                    <div className="dept-kpi">
                      <Award size={15} />
                      <span>{activeDoctor.experience} Experience</span>
                    </div>
                    <div className="dept-kpi">
                      <Sparkles size={15} />
                      <span>{activeDoctor.portfolio.proceduresCount}</span>
                    </div>
                    <div className="dept-kpi">
                      <Users size={15} />
                      <span>{activeDoctor.portfolio.patientsCount}</span>
                    </div>
                    <div className="dept-kpi">
                      <Languages size={15} />
                      <span>{activeDoctor.portfolio.languages.join(', ')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* STICKY 5-TAB PORTFOLIO NAVIGATION */}
            <div className="dept-tabs-bar">
              {[
                { id: 'about', label: 'About & Expertise' },
                { id: 'education', label: 'Education & Career' },
                { id: 'awards', label: 'Awards & Research' },
                {
                  id: 'reviews',
                  label: `Patient Reviews (${activeDoctor.portfolio.reviews.length})`,
                },
                { id: 'schedule', label: 'OPD Schedule & Book' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`dept-tab-btn ${portfolioTab === tab.id ? 'active' : ''}`}
                  onClick={() => setPortfolioTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* PORTFOLIO CONTENT BODY */}
            <div className="modal-body dept-modal-body">
              {/* TAB 1: ABOUT & CLINICAL EXPERTISE */}
              {portfolioTab === 'about' && (
                <div className="dept-overview-grid">
                  <div className="dept-info-card">
                    <h4>
                      <Stethoscope size={17} color="#009C95" /> Clinical Biography
                    </h4>
                    <p style={{ fontSize: '0.9rem', lineHeight: 1.7, marginBottom: 14 }}>
                      {activeDoctor.portfolio.bio}
                    </p>
                    <div className="dept-readiness-box">
                      <strong>Care Philosophy:</strong>
                      <span>&ldquo;{activeDoctor.portfolio.philosophy}&rdquo;</span>
                    </div>

                    <h4 style={{ marginTop: 18, marginBottom: 10 }}>
                      <MapPin size={17} color="#009C95" /> Practice &amp; OPD Chamber
                    </h4>
                    <div className="doc-chamber-details">
                      <div>
                        <strong>Hospital:</strong> {activeDoctor.hospital}
                      </div>
                      <div>
                        <strong>Chamber:</strong> {activeDoctor.portfolio.chamber}
                      </div>
                      <div>
                        <strong>OPD Hours:</strong> {activeDoctor.portfolio.opdDays} (
                        {activeDoctor.portfolio.opdTimings})
                      </div>
                    </div>
                  </div>

                  <div className="dept-info-card">
                    <h4>
                      <CheckCircle2 size={17} color="#009C95" /> Areas of Clinical
                      Expertise
                    </h4>
                    <ul className="dept-check-list">
                      {activeDoctor.portfolio.expertise.map((item) => (
                        <li key={item}>
                          <CheckCircle2 size={15} color="#009C95" />{' '}
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <h4 style={{ marginTop: 16, marginBottom: 10 }}>
                      <Video size={17} color="#009C95" /> Available Consultation Modes
                    </h4>
                    <div className="doc-modes-grid">
                      <div className="dept-condition-pill">
                        In-Person OPD • ₹{activeDoctor.fee}
                      </div>
                      <div className="dept-condition-pill">
                        HD Video Consult • ₹{activeDoctor.fee}
                      </div>
                      <div className="dept-condition-pill">
                        Surgical Second Opinion
                      </div>
                      <div className="dept-condition-pill">
                        Cashless TPA Support
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: EDUCATION & CAREER TIMELINE */}
              {portfolioTab === 'education' && (
                <div className="dept-overview-grid">
                  <div className="dept-info-card">
                    <h4>
                      <GraduationCap size={18} color="#009C95" /> Academic Degrees &amp;
                      Fellowships
                    </h4>
                    <div className="doc-timeline">
                      {activeDoctor.portfolio.education.map((edu) => (
                        <div key={`${edu.year}-${edu.degree}`} className="doc-timeline-item">
                          <span className="doc-timeline-year">{edu.year}</span>
                          <div>
                            <div className="doc-timeline-title">{edu.degree}</div>
                            <div className="doc-timeline-sub">{edu.institute}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="dept-info-card">
                    <h4>
                      <Briefcase size={17} color="#009C95" /> Clinical Leadership
                      Journey
                    </h4>
                    <div className="doc-timeline">
                      {activeDoctor.portfolio.career.map((job) => (
                        <div key={job.period} className="doc-timeline-item">
                          <span className="doc-timeline-year">{job.period}</span>
                          <div>
                            <div className="doc-timeline-title">{job.role}</div>
                            <div className="doc-timeline-sub">{job.org}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: AWARDS, MEMBERSHIPS & RESEARCH */}
              {portfolioTab === 'awards' && (
                <div className="dept-overview-grid">
                  <div className="dept-info-card">
                    <h4>
                      <Award size={17} color="#009C95" /> Honours &amp; Clinical Awards
                    </h4>
                    <ul className="dept-check-list">
                      {activeDoctor.portfolio.awards.map((aw) => (
                        <li key={aw}>
                          <Award size={15} color="#FFD43B" /> <span>{aw}</span>
                        </li>
                      ))}
                    </ul>

                    <h4 style={{ marginTop: 18, marginBottom: 10 }}>
                      <ShieldCheck size={17} color="#009C95" /> Professional Medical
                      Societies
                    </h4>
                    <div className="dept-hubs-row">
                      {activeDoctor.portfolio.memberships.map((mem) => (
                        <span key={mem} className="dept-hub-chip">
                          {mem}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="dept-info-card">
                    <h4>
                      <BookOpen size={17} color="#009C95" /> Selected Peer-Reviewed
                      Publications
                    </h4>
                    <div className="doc-pub-list">
                      {activeDoctor.portfolio.publications.map((pub) => (
                        <div key={pub.title} className="doc-pub-card">
                          <div className="doc-pub-meta">
                            <FileText size={14} color="#009C95" />
                            <span>
                              {pub.journal} • {pub.year}
                            </span>
                          </div>
                          <div className="doc-pub-title">{pub.title}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: VERIFIED PATIENT REVIEWS */}
              {portfolioTab === 'reviews' && (
                <div className="doc-reviews-layout">
                  <div className="dept-info-card doc-rating-summary-box">
                    <div className="doc-big-score">
                      {activeDoctor.portfolio.rating}
                    </div>
                    <div className="doc-stars-row">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          size={16}
                          fill="#FFD43B"
                          color="#FFD43B"
                        />
                      ))}
                    </div>
                    <div style={{ fontSize: '0.84rem', marginBottom: 14 }}>
                      Based on <strong>{activeDoctor.portfolio.reviewCount}</strong>{' '}
                      verified consultations
                    </div>

                    <div className="doc-rating-bars">
                      {[
                        { label: '5 ★', pct: 91 },
                        { label: '4 ★', pct: 7 },
                        { label: '3 ★', pct: 2 },
                      ].map((bar) => (
                        <div key={bar.label} className="rating-bar-row">
                          <span>{bar.label}</span>
                          <div className="rating-bar-track">
                            <div
                              className="rating-bar-fill"
                              style={{ width: `${bar.pct}%` }}
                            />
                          </div>
                          <span>{bar.pct}%</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="doc-review-cards-col">
                    {activeDoctor.portfolio.reviews.map((rev) => (
                      <div key={rev.patient} className="dept-info-card">
                        <div className="doc-rev-top">
                          <div>
                            <strong style={{ color: 'var(--tez-deep)' }}>
                              {rev.patient}
                            </strong>
                            <div style={{ fontSize: '0.78rem', opacity: 0.8 }}>
                              Verified Patient • {rev.date}
                            </div>
                          </div>
                          <span className="dept-cost-pill">{rev.treatment}</span>
                        </div>
                        <p style={{ fontSize: '0.88rem', marginTop: 10 }}>
                          &ldquo;{rev.comment}&rdquo;
                        </p>
                        <div className="doc-rev-foot">
                          <ThumbsUp size={13} /> Recommended Doctor
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 5: INTERACTIVE OPD SCHEDULE & DIRECT BOOKING */}
              {portfolioTab === 'schedule' && (
                <div className="dept-info-card">
                  <h4>
                    <Calendar size={17} color="#009C95" /> Select Date, Mode &amp;
                    Preferred Slot
                  </h4>

                  {/* Mode Switch */}
                  <div className="doc-mode-switch">
                    {['In-Person Consultation', 'Video Tele-Consultation'].map(
                      (mode) => (
                        <button
                          key={mode}
                          type="button"
                          className={`doc-mode-btn ${
                            consultMode === mode ? 'active' : ''
                          }`}
                          onClick={() => setConsultMode(mode)}
                        >
                          {mode === 'Video Tele-Consultation' ? (
                            <Video size={15} />
                          ) : (
                            <Building2 size={15} />
                          )}
                          {mode}
                        </button>
                      )
                    )}
                  </div>

                  {/* 5-Day Date Strip */}
                  <div className="doc-date-strip">
                    {upcomingDays.map((day) => (
                      <button
                        key={day.iso}
                        type="button"
                        className={`doc-date-pill ${
                          pickedDate === day.iso ? 'active' : ''
                        }`}
                        onClick={() => setPickedDate(day.iso)}
                      >
                        <span>{day.label}</span>
                        <strong>{day.dateText}</strong>
                      </button>
                    ))}
                  </div>

                  {/* Time Slots Grid */}
                  <div style={{ marginTop: 16 }}>
                    <div
                      style={{
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        color: 'var(--tez-deep)',
                        marginBottom: 10,
                      }}
                    >
                      Available Slots ({activeDoctor.portfolio.opdTimings})
                    </div>
                    <div className="doc-schedule-slots">
                      {activeDoctor.slots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          className={`doc-schedule-slot-btn ${
                            pickedSlot === slot ? 'active' : ''
                          }`}
                          onClick={() => setPickedSlot(slot)}
                        >
                          <Clock size={14} /> {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Booking Summary Bar */}
                  <div className="doc-booking-summary-bar">
                    <div>
                      <div style={{ fontSize: '0.8rem', opacity: 0.82 }}>
                        Selected Appointment
                      </div>
                      <strong style={{ color: 'var(--tez-deep)' }}>
                        {pickedDate} at {pickedSlot} • {consultMode} (₹
                        {activeDoctor.fee})
                      </strong>
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => {
                        const doc = activeDoctor;
                        setActiveDoctor(null);
                        onOpenBooking({
                          doctor: doc.name,
                          speciality: doc.speciality,
                          hospital: doc.hospital,
                          type: consultMode,
                          date: pickedDate,
                          slot: pickedSlot,
                        });
                      }}
                    >
                      Proceed to Confirm <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              )}

              {/* BOTTOM PORTFOLIO ACTION BAR */}
              <div className="dept-bottom-cta">
                <div>
                  <strong style={{ color: 'var(--tez-deep)' }}>
                    Consultation Fee: ₹{activeDoctor.fee}
                  </strong>
                  <div style={{ fontSize: '0.82rem', opacity: 0.85 }}>
                    {activeDoctor.portfolio.opdDays} • {activeDoctor.portfolio.opdTimings}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => {
                      const doc = activeDoctor;
                      setActiveDoctor(null);
                      onOpenBooking({
                        doctor: doc.name,
                        speciality: doc.speciality,
                        hospital: doc.hospital,
                        type: 'Video Tele-Consultation',
                      });
                    }}
                  >
                    <Video size={14} /> Video Consult
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      const doc = activeDoctor;
                      setActiveDoctor(null);
                      onOpenBooking({
                        doctor: doc.name,
                        speciality: doc.speciality,
                        hospital: doc.hospital,
                        type: 'In-Person Consultation',
                      });
                    }}
                  >
                    <CalendarPlus size={14} /> Book Appointment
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