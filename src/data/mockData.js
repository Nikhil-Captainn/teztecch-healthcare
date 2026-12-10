// Base & Banner Assets
import heroBannerImg from '../assets/base/Banner of mam with basic hospital background .webp';
import kidneyCareImg from '../assets/base/Kidney Transplant Care.webp';
import kneeReplacementImg from '../assets/base/Robotic Bilateral Knee Replacement.webp';
import interventionalCardioImg from '../assets/base/Interventional Cardiology.webp';

// Brand, Founder & Ecosystem Logos
import darkBrandLogo from '../assets/black_background_teztecch-logo.png';
import founderStandImg from '../assets/stand_founder-img.png';
import founderAvatarImg from '../assets/Tejaswini_bhandarkar_mam_profile_photo.png';
import logoInternshala from '../assets/logo_internshala.png';
import logoShoots from '../assets/logo_shoots.png';
import logoTezNews from '../assets/logo_tez-news.png';
import logoTezUtkarsh from '../assets/logo_tez-utkarsh.png';
import logoEvents from '../assets/logo_events.png';
import logoCommunity from '../assets/logo_teztecch-community.png';

// Doctor Portraits
import drAnanyaImg from '../assets/Doctors/Dr Ananya Kulkarni.webp';
import drAshutoshImg from '../assets/Doctors/Dr Ashutosh Deshmukh.webp';
import drJyotiImg from '../assets/Doctors/Dr Jyoti Bala Sharma.webp';
import drRahulImg from '../assets/Doctors/Dr Rahul Bhargava.webp';
import drSanjeevImg from '../assets/Doctors/Dr Sanjeev Gulati.webp';
import drSubhajitImg from '../assets/Doctors/Dr Subhajit Sen.webp';

// Hospital Campus Photos
import nagpurHospitalImg from '../assets/hospital/nagpur_hospital.webp';
import mulundHospitalImg from '../assets/hospital/mulund_hospital.webp';
import gurugramHospitalImg from '../assets/hospital/gurugram_hospital.webp';
import newDelhiHospitalImg from '../assets/hospital/new_delhi_hospital.webp';
import bannerghattaHospitalImg from '../assets/hospital/bannergheta_hospital.webp';
import kolkataHospitalImg from '../assets/hospital/kolkata_hospital.webp';

// News & Clinical Articles
import articleNagpurImg from '../assets/articles/Teztecch Memorial Nagpur.webp';
import articleGurugramImg from '../assets/articles/Teztecch Research Institute, Gurugram.webp';
import articleMulundImg from '../assets/articles/Teztecch Multi-Speciality, Mulund.webp';
import articleOneImg from '../assets/articles/1_article.webp';
import articleTwoImg from '../assets/articles/2_article.webp';
import newsAmbulanceImg from '../assets/news/advance_cardiac_ambulance_news.webp';
import newsRoboticsImg from '../assets/news/Robotics_surgery_launch.webp';
import newsWellnessImg from '../assets/news/wellness_incentives.webp';

export const BRAND_ASSETS = {
  logoUrl:
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgAUDZA8dnHUbhNnrnm-lr5lGcMSMtcX4Yja9FC4Vs2A&s=10',
  darkLogo: darkBrandLogo,
  heroBanner: heroBannerImg,
  newsArticleImg: articleNagpurImg,
};

export const FOUNDER_PROFILE = {
  name: 'Tejaswini Bhandarkar',
  role: 'Founder & Visionary Leader, Teztecch',
  avatar: founderAvatarImg,
  standImage: founderStandImg,
  message:
    'At Teztecch Healthcare, technology and human empathy work hand in hand. Our mission is to make world-class diagnostics, robotic clinical precision, and transparent patient care accessible to every family across Nagpur and India.',
};

export const ECOSYSTEM_LOGOS = [
  { id: 'eco-1', name: 'Teztecch Internshala', img: logoInternshala },
  { id: 'eco-2', name: 'Teztecch Shoots', img: logoShoots },
  { id: 'eco-3', name: 'Teztecch News', img: logoTezNews },
  { id: 'eco-4', name: 'Teztecch Utkarsh', img: logoTezUtkarsh },
  { id: 'eco-5', name: 'Teztecch Events', img: logoEvents },
  { id: 'eco-6', name: 'Teztecch Community', img: logoCommunity },
];

export const SPECIALITIES = [
  {
    id: 'cardiac',
    name: 'Cardiac Sciences',
    icon: 'HeartPulse',
    summary:
      'Interventional cardiology, adult & paediatric CTVS, electrophysiology, and heart failure clinics.',
    procedures: [
      'Coronary Angioplasty & Stenting',
      'Aortic Root Replacement (Bentall Procedure)',
      'Robotic Cardiac Bypass Surgery',
      'Pacemaker & ICD Implantation',
    ],
  },
  {
    id: 'oncology',
    name: 'Oncology & Cancer Care',
    icon: 'Ribbon',
    summary:
      'Comprehensive medical, surgical, and radiation oncology backed by genomic precision diagnostics.',
    procedures: [
      'CAR-T Cell Therapy',
      'HIPEC Surgery',
      'Robotic Oncosurgery',
      'Targeted Immunotherapy',
    ],
  },
  {
    id: 'neurology',
    name: 'Neurology & Neurosurgery',
    icon: 'Brain',
    summary:
      '24x7 stroke unit, epilepsy surgery, movement disorder clinic, and minimally invasive spine care.',
    procedures: [
      'Gamma Knife Radiosurgery',
      'Deep Brain Stimulation (DBS)',
      'Endovascular Coiling for Aneurysm',
      'Minimally Invasive Spine Decompression',
    ],
  },
  {
    id: 'orthopaedics',
    name: 'Orthopaedics & Joint Care',
    icon: 'Bone',
    summary:
      'Robotic-assisted knee & hip replacement, sports injury arthroscopy, and trauma reconstruction.',
    procedures: [
      'Robotic Total Knee Replacement',
      'Total Hip Arthroplasty',
      'ACL / PCL Arthroscopic Reconstruction',
      'Foot & Ankle Deformity Correction',
    ],
  },
  {
    id: 'gastro',
    name: 'Gastroenterology & Liver',
    icon: 'Activity',
    summary:
      'Hepatobiliary sciences, advanced GI endoscopy, bariatric surgery, and liver transplant care.',
    procedures: [
      'Living Donor Liver Transplant',
      'ERCP & Endoscopic Ultrasound',
      'Laparoscopic Gallbladder Surgery',
      'Metabolic & Bariatric Surgery',
    ],
  },
  {
    id: 'nephrology',
    name: 'Nephrology & Urology',
    icon: 'Droplets',
    summary:
      'Dialysis suites, robotic urology, kidney transplant programmes, and laser stone management.',
    procedures: [
      'Kidney Transplant',
      'Water Vapour Therapy (Rezum)',
      'RIRS Laser Kidney Stone Removal',
      'Robotic Prostatectomy',
    ],
  },
  {
    id: 'pulmonology',
    name: 'Pulmonology & Critical Care',
    icon: 'Wind',
    summary:
      'Interventional pulmonology, sleep medicine, dedicated lung failure clinics, and ICU care.',
    procedures: [
      'EBUS Bronchoscopy',
      'ECMO Life Support',
      'Whole Lung Lavage',
      'Sleep Apnoea Diagnostics',
    ],
  },
  {
    id: 'paediatrics',
    name: 'Paediatrics & Neonatology',
    icon: 'Baby',
    summary:
      'Level-III NICU, paediatric cardiac care, developmental clinics, and child immunisation.',
    procedures: [
      'Neonatal Intensive Care (NICU)',
      'Paediatric Minimally Invasive Surgery',
      'Childhood Vaccination & Growth Tracking',
      'Paediatric Neurology Evaluation',
    ],
  },
];

export const HOSPITALS = [
  {
    id: 'nagpur-hq',
    name: 'Teztecch Memorial Super-Speciality Hospital, Nagpur',
    city: 'Nagpur',
    region: 'West India',
    beds: '450+ Beds',
    accreditation: 'NABH & JCI Accredited',
    address: 'Ayodhya Nagar, Nagpur, Maharashtra – 440024',
    phone: '+91 712 274 0100',
    image: nagpurHospitalImg,
  },
  {
    id: 'mumbai-mulund',
    name: 'Teztecch Multi-Speciality Hospital, Mulund',
    city: 'Mumbai',
    region: 'West India',
    beds: '320+ Beds',
    accreditation: 'JCI Accredited',
    address: 'Goregaon-Mulund Link Road, Mumbai – 400078',
    phone: '+91 22 6799 4444',
    image: mulundHospitalImg,
  },
  {
    id: 'gurugram-fmri',
    name: 'Teztecch Research Institute, Gurugram',
    city: 'Gurugram',
    region: 'North India',
    beds: '500+ Beds',
    accreditation: 'JCI & NABH Accredited',
    address: 'Sector 44, Opposite HUDA City Centre, Gurugram',
    phone: '+91 124 492 1021',
    image: gurugramHospitalImg,
  },
  {
    id: 'delhi-vasant',
    name: 'Teztecch Heart & Trauma Institute, New Delhi',
    city: 'New Delhi',
    region: 'North India',
    beds: '280+ Beds',
    accreditation: 'NABH Accredited',
    address: 'Sector B, Pocket 1, Vasant Kunj, New Delhi',
    phone: '+91 11 4277 6222',
    image: newDelhiHospitalImg,
  },
  {
    id: 'bengaluru-bg',
    name: 'Teztecch Hospital, Bannerghatta Road',
    city: 'Bengaluru',
    region: 'South India',
    beds: '400+ Beds',
    accreditation: 'JCI Accredited',
    address: '154/9 Bannerghatta Road, Bengaluru – 560076',
    phone: '+91 80 6621 4444',
    image: bannerghattaHospitalImg,
  },
  {
    id: 'kolkata-anandapur',
    name: 'Teztecch Hospital & Kidney Institute, Kolkata',
    city: 'Kolkata',
    region: 'East India',
    beds: '350+ Beds',
    accreditation: 'NABH Accredited',
    address: '730 Anandapur, E.M. Bypass, Kolkata – 700107',
    phone: '+91 33 6628 4444',
    image: kolkataHospitalImg,
  },
];

export const DOCTORS = [
  {
    id: 'doc-1',
    name: 'Dr. Ashutosh Deshmukh',
    initials: 'AD',
    photo: drAshutoshImg,
    speciality: 'Cardiac Sciences',
    designation: 'Director – Interventional Cardiology',
    hospital: 'Teztecch Memorial Super-Speciality Hospital, Nagpur',
    experience: '22+ Years',
    fee: 1000,
    slots: ['10:00 AM', '11:30 AM', '04:00 PM', '06:00 PM'],
  },
  {
    id: 'doc-2',
    name: 'Dr. Jyoti Bala Sharma',
    initials: 'JS',
    photo: drJyotiImg,
    speciality: 'Neurology & Neurosurgery',
    designation: 'Senior Consultant – Neurology & Stroke',
    hospital: 'Teztecch Research Institute, Gurugram',
    experience: '18+ Years',
    fee: 1200,
    slots: ['09:30 AM', '12:00 PM', '03:30 PM', '05:30 PM'],
  },
  {
    id: 'doc-3',
    name: 'Dr. Rahul Bhargava',
    initials: 'RB',
    photo: drRahulImg,
    speciality: 'Oncology & Cancer Care',
    designation: 'Principal Director – Haematology & BMT',
    hospital: 'Teztecch Multi-Speciality Hospital, Mulund',
    experience: '20+ Years',
    fee: 1500,
    slots: ['10:30 AM', '01:00 PM', '04:30 PM'],
  },
  {
    id: 'doc-4',
    name: 'Dr. Ananya Kulkarni',
    initials: 'AK',
    photo: drAnanyaImg,
    speciality: 'Orthopaedics & Joint Care',
    designation: 'Head – Robotic Joint Replacement',
    hospital: 'Teztecch Memorial Super-Speciality Hospital, Nagpur',
    experience: '15+ Years',
    fee: 900,
    slots: ['10:00 AM', '12:30 PM', '05:00 PM'],
  },
  {
    id: 'doc-5',
    name: 'Dr. Sanjeev Gulati',
    initials: 'SG',
    photo: drSanjeevImg,
    speciality: 'Nephrology & Urology',
    designation: 'Chairman – Nephrology & Kidney Transplant',
    hospital: 'Teztecch Heart & Trauma Institute, New Delhi',
    experience: '25+ Years',
    fee: 1300,
    slots: ['09:00 AM', '11:00 AM', '02:30 PM'],
  },
  {
    id: 'doc-6',
    name: 'Dr. Subhajit Sen',
    initials: 'SS',
    photo: drSubhajitImg,
    speciality: 'Pulmonology & Critical Care',
    designation: 'Senior Consultant – Respiratory Medicine',
    hospital: 'Teztecch Hospital & Kidney Institute, Kolkata',
    experience: '14+ Years',
    fee: 850,
    slots: ['11:00 AM', '02:00 PM', '06:00 PM'],
  },
];

export const NEWS_ARTICLES = [
  {
    id: 'news-1',
    type: 'Clinical Articles',
    category: 'Clinical Breakthrough',
    date: 'Nov 28, 2026',
    hospital: 'Teztecch Memorial, Nagpur',
    title: 'Green Corridor Heart Transplant Completed in 63 Minutes Across 95 km',
    excerpt:
      'Our multidisciplinary cardiac transplant unit successfully transported and implanted a donor heart in record time, giving a 34-year-old patient a new lease on life.',
    content:
      'Coordinating closely with traffic police and emergency aviation teams, Teztecch Memorial Super-Speciality Hospital Nagpur established a seamless 95 km green corridor. The donor heart arrived in 63 minutes and the surgical team completed the transplant with stable post-operative recovery in the Cardiac ICU.',
    image: articleNagpurImg,
  },
  {
    id: 'news-2',
    type: 'Clinical Articles',
    category: 'Neurology Health Blog',
    date: 'Nov 24, 2026',
    hospital: 'Teztecch Research Institute, Gurugram',
    title: 'Warning Signs of a Brain Blood Clot & Why the Golden Hour Matters',
    excerpt:
      'Recognising early F.A.S.T. stroke symptoms and reaching a comprehensive stroke centre within 60 minutes dramatically improves neurological recovery.',
    content:
      'Sudden facial drooping, arm weakness, slurred speech, or sudden severe headache should never be ignored. Modern mechanical thrombectomy and clot-busting medications performed at Teztecch 24x7 Stroke Units can restore blood flow and prevent permanent disability.',
    image: articleGurugramImg,
  },
  {
    id: 'news-3',
    type: 'Clinical Articles',
    category: 'Medical Innovation',
    date: 'Nov 19, 2026',
    hospital: 'Teztecch Multi-Speciality, Mulund',
    title: 'Dedicated Robotic Surgery & Genomic Medicine Wing Launched',
    excerpt:
      'Next-generation robotic precision paired with personalised genomic profiling now enables minimally invasive procedures with faster discharge times.',
    content:
      'The new Teztecch Institute of Robotic Surgery & Genomic Medicine integrates sub-millimetre surgical robotics for oncology, orthopaedics, and urology. Patients benefit from smaller incisions, reduced blood loss, and up to 40% shorter hospital stays.',
    image: articleMulundImg,
  },
  {
    id: 'news-4',
    type: 'Latest News',
    category: 'Emergency Fleet',
    date: 'Dec 02, 2026',
    hospital: 'Teztecch Memorial, Nagpur',
    title: '24x7 Advanced Cardiac Life Support (ACLS) Ambulance Network Flagged Off',
    excerpt:
      'GPS-dispatched ICU ambulances equipped with live ECG telemetry now connect Vidarbha highways directly to our cardiac cath labs.',
    content:
      'Every Teztecch ACLS ambulance streams live patient vitals and 12-lead ECG data directly to emergency physicians before the patient reaches hospital doors, cutting door-to-balloon time dramatically.',
    image: newsAmbulanceImg,
  },
  {
    id: 'news-5',
    type: 'Latest News',
    category: 'Surgical Milestone',
    date: 'Dec 01, 2026',
    hospital: 'Teztecch Research Institute, Gurugram',
    title: 'Next-Gen Robotic Surgical Suite Completes 500+ Precision Procedures',
    excerpt:
      'Minimally invasive robotic interventions across oncology, urology, and joint replacement record 99.4% clinical safety outcomes.',
    content:
      'With high-definition 3D surgical visualisation and tremor-free micro-instruments, our surgical robotics wing enables patients to resume mobility much sooner with minimal post-operative pain.',
    image: newsRoboticsImg,
  },
  {
    id: 'news-6',
    type: 'Latest News',
    category: 'Community Health',
    date: 'Nov 30, 2026',
    hospital: 'Teztecch Pan-India Network',
    title: 'Annual Preventive Wellness & Corporate Health Incentives Programme',
    excerpt:
      'Comprehensive full-body screening packages and cardiac risk assessments launched with family wellness benefits across all 6 hubs.',
    content:
      'Preventive diagnostics catch silent lifestyle conditions years before symptoms appear. Our structured wellness drives include lipid profiling, HbA1c, vitamin panels, and personalised doctor reviews.',
    image: newsWellnessImg,
  },
  {
    id: 'news-7',
    type: 'Clinical Articles',
    category: 'Preventive Care',
    date: 'Nov 15, 2026',
    hospital: 'Teztecch Memorial, Nagpur',
    title: 'Understanding Early Metabolic & Cardiac Screening After Age 30',
    excerpt:
      'Simple annual blood panels and stress-echo evaluations help detect hidden cardiovascular risks early.',
    content:
      'Cardiologists recommend baseline lipid, blood pressure, and HbA1c screening starting in your early thirties—especially for individuals with high work stress or a family history of heart disease.',
    image: articleOneImg,
  },
  {
    id: 'news-8',
    type: 'Clinical Articles',
    category: 'Recovery Guide',
    date: 'Nov 10, 2026',
    hospital: 'Teztecch Multi-Speciality, Mulund',
    title: 'Post-Surgery Physiotherapy & Nutrition Checklist for Faster Healing',
    excerpt:
      'Structured movement milestones and protein-rich recovery nutrition cut joint and cardiac recovery timelines in half.',
    content:
      'Guided physiotherapy beginning within 24 hours of robotic surgery restores joint strength safely while lowering clot risks. Pair sessions with balanced hydration and doctor-approved nutrition.',
    image: articleTwoImg,
  },
];

export const PATIENT_STORIES = [
  {
    id: 'st-1',
    patient: 'Ravinder Kumar Kataria',
    treatment: 'Kidney Transplant Care',
    hospital: 'Teztecch Heart & Trauma Institute, New Delhi',
    image: kidneyCareImg,
    quote:
      'From the emergency triage to post-transplant follow-up, Dr. Sanjeev Gulati and the nursing team explained every step clearly and gave our family complete confidence.',
  },
  {
    id: 'st-2',
    patient: 'Meera Deshpande',
    treatment: 'Robotic Bilateral Knee Replacement',
    hospital: 'Teztecch Memorial Super-Speciality Hospital, Nagpur',
    image: kneeReplacementImg,
    quote:
      'I walked with support within 24 hours of surgery. The physiotherapy coordination and clean digital report tracking made recovery effortless.',
  },
  {
    id: 'st-3',
    patient: 'Arjun Malhotra',
    treatment: 'Interventional Cardiology',
    hospital: 'Teztecch Multi-Speciality Hospital, Mulund',
    image: interventionalCardioImg,
    quote:
      'Transparent cost estimates, zero waiting during emergency admission, and genuine compassion from every caregiver we met.',
  },
];

export const CARE_JOURNEY = [
  {
    step: '1',
    title: 'Submit Enquiry / Book Online',
    desc: 'Choose your speciality, preferred hospital, and specialist slot in seconds.',
  },
  {
    step: '2',
    title: 'Medical Report Review',
    desc: 'Share prior prescriptions or lab reports for pre-consultation evaluation.',
  },
  {
    step: '3',
    title: 'Preliminary Treatment Plan',
    desc: 'Receive clear doctor guidance and an indicative treatment cost estimate.',
  },
  {
    step: '4',
    title: 'Hassle-Free Hospital Visit',
    desc: 'Dedicated patient coordinators handle registration, diagnostics, and admission.',
  },
  {
    step: '5',
    title: 'Clinical Excellence & Care',
    desc: 'NABH & JCI accredited care protocols with 24x7 ICU and nursing support.',
  },
  {
    step: '6',
    title: 'Digital Reports & Follow-Up',
    desc: 'Access all lab reports, discharge summaries, and tele-consults in one portal.',
  },
];

export const SAMPLE_REPORTS = [
  {
    id: 'REP-9041',
    uhid: 'TZ-2026-101',
    patientName: 'Demo Patient',
    testName: 'Complete Cardiac Profile & Lipid Panel',
    date: 'Nov 25, 2026',
    hospital: 'Teztecch Memorial, Nagpur',
    status: 'Normal',
    summary: 'Total Cholesterol: 172 mg/dL | HDL: 52 mg/dL | LDL: 98 mg/dL | ECG: Normal Sinus Rhythm',
  },
  {
    id: 'REP-9042',
    uhid: 'TZ-2026-101',
    patientName: 'Demo Patient',
    testName: 'HbA1c & Fasting Blood Glucose',
    date: 'Nov 25, 2026',
    hospital: 'Teztecch Memorial, Nagpur',
    status: 'Normal',
    summary: 'HbA1c: 5.4% | Fasting Glucose: 91 mg/dL | Recommended annual wellness review',
  },
];