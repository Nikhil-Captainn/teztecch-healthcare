import React, { useMemo, useState } from 'react';
import {
  Quote,
  Star,
  Heart,
  CheckCircle2,
  Clock,
  Building2,
  Stethoscope,
  CalendarPlus,
  ArrowRight,
  X,
  PlusCircle,
  Sparkles,
  ShieldCheck,
  Award,
  Users,
  Globe,
  Plane,
  FileText,
  ThumbsUp,
  Activity,
  PhoneCall,
  Send,
} from 'lucide-react';
import {
  CARE_JOURNEY,
  DOCTORS,
  FOUNDER_PROFILE,
  HOSPITALS,
  PATIENT_STORIES,
} from '../data/mockData';

const USER_STORIES_KEY = 'teztecch_user_patient_stories_v1';

// Rich clinical case-study metadata mapped to your 3 local PATIENT_STORIES
const STORY_ENRICHMENTS = {
  'st-1': {
    category: 'Transplant & Renal',
    city: 'New Delhi',
    age: '54 yrs',
    doctor: 'Dr. Sanjeev Gulati',
    speciality: 'Nephrology & Urology',
    outcomeBadge: 'Normal Renal Function',
    hospitalStay: '8 Days',
    recoveryTime: '4 Weeks',
    rating: 5,
    helpfulCount: 142,
    timeline: [
      {
        stage: 'Before Admission',
        detail:
          'Diagnosed with Stage-5 CKD requiring thrice-weekly dialysis and persistent fatigue.',
      },
      {
        stage: 'Clinical Intervention',
        detail:
          'Completed HLA cross-match and ABO-compatible living donor kidney transplant with sterile isolation care.',
      },
      {
        stage: 'Recovery & Outcome',
        detail:
          'Creatinine stabilised to 1.0 mg/dL within 10 days; now dialysis-free with quarterly digital tele-follow-ups.',
      },
    ],
  },
  'st-2': {
    category: 'Robotic Orthopaedics',
    city: 'Nagpur',
    age: '63 yrs',
    doctor: 'Dr. Ananya Kulkarni',
    speciality: 'Orthopaedics & Joint Care',
    outcomeBadge: 'Walked in 24 Hrs',
    hospitalStay: '4 Days',
    recoveryTime: '3 Weeks',
    rating: 5,
    helpfulCount: 189,
    timeline: [
      {
        stage: 'Before Admission',
        detail:
          'Severe bilateral knee osteoarthritis restricting stair climbing and daily morning walks for 5 years.',
      },
      {
        stage: 'Clinical Intervention',
        detail:
          'CT-guided sub-millimetre Robotic Bilateral Total Knee Replacement preserving natural ligaments.',
      },
      {
        stage: 'Recovery & Outcome',
        detail:
          'Supported steps within 24 hours; resumed independent morning walks within 3 weeks with guided physio.',
      },
    ],
  },
  'st-3': {
    category: 'Cardiac Care',
    city: 'Mumbai',
    age: '47 yrs',
    doctor: 'Dr. Ashutosh Deshmukh',
    speciality: 'Cardiac Sciences',
    outcomeBadge: '35-Min Emergency PCI',
    hospitalStay: '3 Days',
    recoveryTime: '10 Days',
    rating: 5,
    helpfulCount: 164,
    timeline: [
      {
        stage: 'Before Admission',
        detail:
          'Presented at 24x7 ER with acute chest tightness and 95% LAD coronary blockage on live ECG telemetry.',
      },
      {
        stage: 'Clinical Intervention',
        detail:
          'Rapid radial-route IVUS-guided coronary angioplasty and drug-eluting stent placement under 35 minutes.',
      },
      {
        stage: 'Recovery & Outcome',
        detail:
          'Discharged on Day 3 with normal ejection fraction and structured preventive cardiac rehab.',
      },
    ],
  },
};

// Additional verified clinical recovery stories for richer category filtering
const EXTRA_STORIES = [
  {
    id: 'st-4',
    patient: 'Sunita Agarwal',
    treatment: 'Golden Hour Stroke Recovery',
    hospital: 'Teztecch Research Institute, Gurugram',
    image:
      'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=1000&q=80',
    quote:
      'Reaching the 24x7 Stroke Unit within 40 minutes of slurred speech saved my mother from permanent paralysis. Dr. Jyoti Bala Sharma’s rapid protocol was extraordinary.',
    category: 'Neuro & Oncology',
    city: 'Gurugram',
    age: '61 yrs',
    doctor: 'Dr. Jyoti Bala Sharma',
    speciality: 'Neurology & Neurosurgery',
    outcomeBadge: 'Full Speech & Mobility',
    hospitalStay: '4 Days',
    recoveryTime: '2 Weeks',
    rating: 5,
    helpfulCount: 118,
    timeline: [
      {
        stage: 'Before Admission',
        detail:
          'Sudden left-arm weakness and slurred speech recognised via F.A.S.T. emergency checklist.',
      },
      {
        stage: 'Clinical Intervention',
        detail:
          'Immediate CT angiogram and clot-busting IV thrombolysis started within 22 minutes of ER arrival.',
      },
      {
        stage: 'Recovery & Outcome',
        detail:
          'Full speech clarity and limb strength regained prior to discharge with neuro-physio support.',
      },
    ],
  },
  {
    id: 'st-5',
    patient: 'Prashant Kulkarni',
    treatment: 'Haematology & BMT Remission',
    hospital: 'Teztecch Multi-Speciality Hospital, Mulund',
    image:
      'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1000&q=80',
    quote:
      'The HEPA-filtered BMT wing and Dr. Rahul Bhargava’s Tumour Board guidance gave our family honest clarity and complete remission after a difficult diagnosis.',
    category: 'Neuro & Oncology',
    city: 'Pune / Mumbai',
    age: '39 yrs',
    doctor: 'Dr. Rahul Bhargava',
    speciality: 'Oncology & Cancer Care',
    outcomeBadge: 'Complete Remission',
    hospitalStay: '14 Days',
    recoveryTime: '6 Weeks',
    rating: 5,
    helpfulCount: 151,
    timeline: [
      {
        stage: 'Before Admission',
        detail:
          'Referred for relapsed lymphoma requiring advanced stem cell evaluation and genomic profiling.',
      },
      {
        stage: 'Clinical Intervention',
        detail:
          'Targeted immunotherapy followed by autologous stem cell transplant in infection-controlled HEPA suite.',
      },
      {
        stage: 'Recovery & Outcome',
        detail:
          'Clean PET-CT remission scan at 90 days; returned to full-time work with remote portal monitoring.',
      },
    ],
  },
  {
    id: 'st-6',
    patient: 'Debashish Chatterjee',
    treatment: 'Sleep Apnoea & EBUS Lung Care',
    hospital: 'Teztecch Hospital & Kidney Institute, Kolkata',
    image:
      'https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1000&q=80',
    quote:
      'Years of daytime exhaustion ended after my overnight sleep study and painless EBUS checkup with Dr. Subhajit Sen. Crisp digital reports made follow-ups effortless.',
    category: 'Cardiac Care',
    city: 'Kolkata',
    age: '50 yrs',
    doctor: 'Dr. Subhajit Sen',
    speciality: 'Pulmonology & Critical Care',
    outcomeBadge: '96% Better Sleep Score',
    hospitalStay: '1 Night',
    recoveryTime: 'Immediate',
    rating: 5,
    helpfulCount: 94,
    timeline: [
      {
        stage: 'Before Admission',
        detail:
          'Chronic snoring, morning headaches, and oxygen dips during sleep affecting blood pressure.',
      },
      {
        stage: 'Clinical Intervention',
        detail:
          'Level-1 Polysomnography sleep study and custom auto-CPAP titration in our Kolkata Sleep Lab.',
      },
      {
        stage: 'Recovery & Outcome',
        detail:
          'Restful 7-hour sleep restored within 10 days alongside normalised morning blood pressure.',
      },
    ],
  },
];

const STORY_FILTERS = [
  'All Stories',
  'Cardiac Care',
  'Robotic Orthopaedics',
  'Transplant & Renal',
  'Neuro & Oncology',
];

const VISION_PILLARS = [
  {
    id: 'compassion',
    label: 'Compassionate Care',
    headline: 'Empathy Before Paperwork',
    text: 'Every Teztecch hospital assigns a dedicated care coordinator so families focus on healing—not hospital queues, confusing bills, or scattered prescriptions.',
  },
  {
    id: 'precision',
    label: 'Digital & Robotic Precision',
    headline: 'Technology Built for Safer Outcomes',
    text: 'From CT-guided robotic joint suites to 60-minute NABL digital lab reports and live ACLS ambulance ECG telemetry, technology empowers our doctors to act faster.',
  },
  {
    id: 'access',
    label: 'Nagpur to Pan-India',
    headline: 'Quaternary Excellence Close to Home',
    text: 'Anchored from our Nagpur headquarters across 6 major Indian hubs, we bring JCI & NABH accredited super-speciality care directly to Tier-1 and Tier-2 communities.',
  },
];

const STEP_DETAILS = [
  {
    duration: 'Under 2 Minutes',
    ctaLabel: 'Book Appointment Now',
    actionType: 'booking',
    checklist: [
      'Choose In-Person OPD, HD Video Consult, or Second Opinion',
      'Pick your preferred hospital campus, specialist & live time slot',
      'Receive instant TZ-APT booking ID and SMS/Portal confirmation',
    ],
  },
  {
    duration: 'Within 4 Hours',
    ctaLabel: 'Request Report Review',
    actionType: 'estimate',
    checklist: [
      'Share prior prescriptions, MRI/CT scans, or blood panels digitally',
      'Pre-screened by specialist clinical associates before your visit',
      'Avoid repeating recent valid NABL diagnostic tests',
    ],
  },
  {
    duration: 'Within 24 Hours',
    ctaLabel: 'Get Free Cost Estimate',
    actionType: 'estimate',
    checklist: [
      'Transparent itemised package estimate across room categories',
      'Cashless TPA & corporate insurance pre-authorisation check',
      'Clear recovery timeline & expected length of hospital stay',
    ],
  },
  {
    duration: 'Zero-Queue Check-In',
    ctaLabel: 'Explore Hospital Campuses',
    actionType: 'hospitals',
    checklist: [
      'Priority front-desk admission with pre-verified UHID',
      'Dedicated floor coordinator for diagnostics & pharmacy',
      'Airport/railway transfer assistance for outstation families',
    ],
  },
  {
    duration: '24x7 Monitored Care',
    ctaLabel: 'View Centres of Excellence',
    actionType: 'specialities',
    checklist: [
      'NABH & JCI accredited modular OTs and robotic surgical suites',
      '1:1 critical care ICU nursing and daily family doctor briefings',
      'Tailored clinical nutrition & early physiotherapy mobilisation',
    ],
  },
  {
    duration: 'Lifetime Digital Access',
    ctaLabel: 'Open Patient Portal',
    actionType: 'portal',
    checklist: [
      'Download NABL lab reports & discharge summaries anytime',
      'Scheduled post-op video follow-ups from the comfort of home',
      'Direct helpline access for medication & rehab questions',
    ],
  },
];

function getSavedUserStories() {
  try {
    return JSON.parse(localStorage.getItem(USER_STORIES_KEY) || '[]');
  } catch {
    return [];
  }
}

export default function PatientStories({ onOpenBooking, onOpenPortal }) {
  const [selectedFilter, setSelectedFilter] = useState('All Stories');
  const [userStories, setUserStories] = useState(() => getSavedUserStories());
  const [applaudedIds, setApplaudedIds] = useState([]);

  // Modals
  const [activeStory, setActiveStory] = useState(null);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [storyForm, setStoryForm] = useState({
    patient: '',
    city: 'Nagpur',
    treatment: 'Cardiac Care',
    hospital: HOSPITALS[0].name,
    doctor: DOCTORS[0].name,
    rating: 5,
    quote: '',
  });

  // Founder Vision Pillar state
  const [activePillarId, setActivePillarId] = useState(VISION_PILLARS[0].id);

  // Interactive 6-Step Journey state
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  // Merge your 3 local stories + 3 extra clinical stories + user-submitted stories
  const allStories = useMemo(() => {
    const baseEnriched = PATIENT_STORIES.map((s) => ({
      ...s,
      ...(STORY_ENRICHMENTS[s.id] || STORY_ENRICHMENTS['st-1']),
    }));
    return [...userStories, ...baseEnriched, ...EXTRA_STORIES];
  }, [userStories]);

  const visibleStories = useMemo(() => {
    if (selectedFilter === 'All Stories') return allStories;
    return allStories.filter((s) => s.category === selectedFilter);
  }, [allStories, selectedFilter]);

  const activePillar =
    VISION_PILLARS.find((p) => p.id === activePillarId) || VISION_PILLARS[0];

  const activeStepData = CARE_JOURNEY[activeStepIdx] || CARE_JOURNEY[0];
  const activeStepMeta = STEP_DETAILS[activeStepIdx] || STEP_DETAILS[0];

  const toggleApplaud = (storyId) => {
    setApplaudedIds((prev) =>
      prev.includes(storyId)
        ? prev.filter((id) => id !== storyId)
        : [...prev, storyId]
    );
  };

  const handleBookSafe = (prefill = {}) => {
    setActiveStory(null);
    if (typeof onOpenBooking === 'function') {
      onOpenBooking(prefill);
      return;
    }
    document.getElementById('doctors')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleJourneyAction = (actionType) => {
    if (actionType === 'booking') {
      handleBookSafe();
    } else if (actionType === 'estimate') {
      handleBookSafe({ type: 'Cost Estimate & Second Opinion' });
    } else if (actionType === 'portal') {
      if (typeof onOpenPortal === 'function') {
        onOpenPortal();
      }
    } else if (actionType === 'hospitals') {
      document.getElementById('hospitals')?.scrollIntoView({ behavior: 'smooth' });
    } else if (actionType === 'specialities') {
      document.getElementById('specialities')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleShareSubmit = (e) => {
    e.preventDefault();
    if (!storyForm.patient.trim() || !storyForm.quote.trim()) return;

    const newStory = {
      id: `user-st-${Date.now()}`,
      patient: storyForm.patient.trim(),
      treatment: storyForm.treatment,
      hospital: storyForm.hospital,
      image: PATIENT_STORIES[1]?.image || EXTRA_STORIES[0].image,
      quote: storyForm.quote.trim(),
      category:
        STORY_FILTERS.includes(storyForm.treatment)
          ? storyForm.treatment
          : 'Cardiac Care',
      city: storyForm.city || 'Nagpur',
      age: 'Verified Patient',
      doctor: storyForm.doctor,
      speciality: storyForm.treatment,
      outcomeBadge: 'Patient Submitted',
      hospitalStay: 'Verified Care',
      recoveryTime: 'Successful Recovery',
      rating: Number(storyForm.rating) || 5,
      helpfulCount: 1,
      timeline: [
        {
          stage: 'Consultation',
          detail: `Consulted ${storyForm.doctor} at ${storyForm.hospital}.`,
        },
        {
          stage: 'Treatment & Care',
          detail: `Completed personalised care plan under ${storyForm.treatment}.`,
        },
        {
          stage: 'Recovery Note',
          detail: storyForm.quote.trim(),
        },
      ],
    };

    const updated = [newStory, ...userStories];
    setUserStories(updated);
    try {
      localStorage.setItem(USER_STORIES_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage limits
    }
    setSubmitSuccess(true);
    setStoryForm({
      patient: '',
      city: 'Nagpur',
      treatment: 'Cardiac Care',
      hospital: HOSPITALS[0].name,
      doctor: DOCTORS[0].name,
      rating: 5,
      quote: '',
    });
  };

  return (
    <section id="stories" className="section section-light">
      <div className="container">
        {/* SECTION HEADER + TRUST STATS + SHARE STORY CTA */}
        <div className="section-header trust-section-header">
          <div>
            <span className="section-eyebrow">Patient Voices &amp; Real Outcomes</span>
            <h2 className="section-title">Stories of Trust, Care &amp; Healing</h2>
            <p className="section-sub">
              Real recovery journeys from patients treated across Nagpur, Mumbai, Delhi
              NCR, Bengaluru, and Kolkata—backed by transparent outcomes.
            </p>
          </div>

          <div className="trust-header-right">
            <div className="spec-header-stats">
              <div className="spec-mini-stat trust-stat-card">
                <strong>98.7%</strong>
                <span>Patient Trust Score</span>
              </div>
              <div className="spec-mini-stat trust-stat-card">
                <strong>2.4L+</strong>
                <span>Happy Families</span>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => {
                setSubmitSuccess(false);
                setShareModalOpen(true);
              }}
            >
              <PlusCircle size={15} /> Share Your Story
            </button>
          </div>
        </div>

        {/* STORY CATEGORY FILTER TABS */}
        <div className="tabs-row" style={{ marginBottom: 24 }}>
          {STORY_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`tab-btn trust-tab-btn ${
                selectedFilter === cat ? 'active' : ''
              }`}
              onClick={() => setSelectedFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* UPGRADED PATIENT STORIES GRID */}
        <div className="stories-grid stories-grid-pro">
          {visibleStories.map((story) => {
            const isApplauded = applaudedIds.includes(story.id);
            const displayCount = (story.helpfulCount || 50) + (isApplauded ? 1 : 0);
            return (
              <article key={story.id} className="story-card story-card-pro">
                <div
                  className="story-img-wrap story-img-clickable"
                  onClick={() => setActiveStory(story)}
                >
                  <img src={story.image} alt={story.treatment} loading="lazy" />
                  <span className="story-outcome-badge">{story.outcomeBadge}</span>
                  <span className="story-rating-badge">
                    <Star size={11} fill="#FFD43B" color="#FFD43B" /> {story.rating}.0
                  </span>
                </div>

                <div className="story-body">
                  <div className="story-top-meta">
                    <Quote size={22} color="#20B8AE" />
                    <span className="story-recovery-pill">
                      <Clock size={12} /> Recovery: {story.recoveryTime}
                    </span>
                  </div>

                  <p className="story-quote">&ldquo;{story.quote}&rdquo;</p>

                  <div className="story-patient-box">
                    <div className="story-patient-name">
                      {story.patient}{' '}
                      <span className="story-patient-city">• {story.city}</span>
                    </div>
                    <div className="story-treatment-name">{story.treatment}</div>
                    <div className="story-hosp-meta">
                      <span>{story.doctor}</span> • <span>{story.hospital}</span>
                    </div>
                  </div>

                  <div className="story-card-footer">
                    <button
                      type="button"
                      className="spec-link"
                      onClick={() => setActiveStory(story)}
                    >
                      Full Recovery Story <ArrowRight size={14} />
                    </button>

                    <button
                      type="button"
                      className={`story-applaud-btn ${isApplauded ? 'active' : ''}`}
                      onClick={() => toggleApplaud(story.id)}
                      title="Mark story inspiring"
                    >
                      <Heart
                        size={13}
                        fill={isApplauded ? 'currentColor' : 'none'}
                      />
                      <span>{displayCount}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* =========================================================
            UPGRADED FOUNDER LEADERSHIP VISION SPOTLIGHT
           ========================================================= */}
        <div className="founder-spotlight founder-spotlight-pro">
          <div className="founder-content-col">
            <span className="section-eyebrow">Leadership Vision &amp; Ethos</span>
            <div className="founder-header-row">
              <img
                src={FOUNDER_PROFILE.avatar}
                alt={FOUNDER_PROFILE.name}
                className="founder-avatar"
              />
              <div>
                <h3 style={{ fontSize: '1.38rem', marginBottom: 2 }}>
                  {FOUNDER_PROFILE.name}
                </h3>
                <div className="founder-role-text">{FOUNDER_PROFILE.role}</div>
              </div>
            </div>

            <p className="founder-quote-text">
              &ldquo;{FOUNDER_PROFILE.message}&rdquo;
            </p>

            {/* Interactive Vision Pillar Switcher */}
            <div className="founder-pillars-tabs">
              {VISION_PILLARS.map((pillar) => (
                <button
                  key={pillar.id}
                  type="button"
                  className={`founder-pillar-btn ${
                    activePillarId === pillar.id ? 'active' : ''
                  }`}
                  onClick={() => setActivePillarId(pillar.id)}
                >
                  <Sparkles size={13} /> {pillar.label}
                </button>
              ))}
            </div>

            <div className="founder-pillar-panel">
              <h4>{activePillar.headline}</h4>
              <p>{activePillar.text}</p>
            </div>

            <div className="founder-metrics-row">
              <span>
                <ShieldCheck size={15} /> NABH &amp; JCI Protocols
              </span>
              <span>
                <Users size={15} /> 17,900+ Caregivers
              </span>
              <span>
                <Award size={15} /> Nagpur Flagship HQ
              </span>
            </div>
          </div>

          <div className="founder-stand-wrap founder-stand-pro">
            <img
              src={FOUNDER_PROFILE.standImage}
              alt={`${FOUNDER_PROFILE.name} — Teztecch`}
              loading="lazy"
            />
          </div>
        </div>

        {/* =========================================================
            INTERACTIVE 6-STEP TEZTECCH CARE JOURNEY
           ========================================================= */}
        <div className="section-header" style={{ marginBottom: 20 }}>
          <div>
            <span className="section-eyebrow">Seamless Patient Experience</span>
            <h2 className="section-title">Your Teztecch Care Journey</h2>
            <p className="section-sub">
              Click any step below to see exactly what happens, expected turnaround time,
              and how our coordinators guide you from enquiry to full recovery.
            </p>
          </div>
        </div>

        {/* Connected 6-Step Selector Grid */}
        <div className="journey-grid journey-grid-interactive">
          {CARE_JOURNEY.map((item, idx) => {
            const isActive = idx === activeStepIdx;
            return (
              <button
                key={item.step}
                type="button"
                className={`journey-step journey-step-btn ${
                  isActive ? 'active' : ''
                }`}
                onClick={() => setActiveStepIdx(idx)}
              >
                <div className="journey-step-top">
                  <div className="step-num">{item.step}</div>
                  <span className="journey-time-tag">
                    {STEP_DETAILS[idx]?.duration}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.02rem', marginBottom: 6 }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.84rem' }}>{item.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Active Step Detail Spotlight Panel */}
        <div className="journey-detail-panel">
          <div className="journey-detail-left">
            <span className="hospital-badge">
              Step {activeStepData.step} of {CARE_JOURNEY.length} •{' '}
              {activeStepMeta.duration}
            </span>
            <h3>{activeStepData.title}</h3>
            <p>{activeStepData.desc}</p>
            <ul className="journey-checklist">
              {activeStepMeta.checklist.map((point) => (
                <li key={point}>
                  <CheckCircle2 size={15} color="#009C95" /> <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="journey-detail-right">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => handleJourneyAction(activeStepMeta.actionType)}
            >
              {activeStepMeta.ctaLabel} <ArrowRight size={15} />
            </button>
            <div className="journey-nav-row">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                disabled={activeStepIdx === 0}
                onClick={() => setActiveStepIdx((p) => Math.max(0, p - 1))}
              >
                Previous Step
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                disabled={activeStepIdx === CARE_JOURNEY.length - 1}
                onClick={() =>
                  setActiveStepIdx((p) =>
                    Math.min(CARE_JOURNEY.length - 1, p + 1)
                  )
                }
              >
                Next Step
              </button>
            </div>
          </div>
        </div>

        {/* OUTSTATION & INTERNATIONAL PATIENT CONCIERGE BANNER */}
        <div className="concierge-banner">
          <div className="concierge-left">
            <div className="concierge-badge">
              <Globe size={14} /> Outstation &amp; International Patient Desk
            </div>
            <h3>Travelling to Nagpur or Another Teztecch Hub for Treatment?</h3>
            <p>
              Our dedicated concierge handles medical visa letters, airport &amp; railway
              pickups, family accommodation, and cashless TPA coordination end-to-end.
            </p>
            <div className="concierge-perks">
              <span>
                <Plane size={14} /> Airport Pickup
              </span>
              <span>
                <FileText size={14} /> Visa &amp; TPA Desk
              </span>
              <span>
                <PhoneCall size={14} /> 24x7 Care Manager
              </span>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-yellow"
            onClick={() =>
              handleBookSafe({ type: 'Cost Estimate & Second Opinion' })
            }
          >
            Connect with Care Coordinator <ArrowRight size={15} />
          </button>
        </div>
      </div>

      {/* =========================================================
          MODAL 1: FULL PATIENT RECOVERY CASE STUDY
         ========================================================= */}
      {activeStory && (
        <div className="modal-backdrop" onClick={() => setActiveStory(null)}>
          <div
            className="modal-box modal-box-wide dept-page-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="dept-hero-banner"
              style={{
                backgroundImage: `linear-gradient(108deg, rgba(0, 38, 37, 0.94) 0%, rgba(6, 78, 75, 0.84) 58%, rgba(0, 156, 149, 0.7) 100%), url("${activeStory.image}")`,
              }}
            >
              <button
                type="button"
                className="modal-close dept-close-btn"
                onClick={() => setActiveStory(null)}
                aria-label="Close recovery story"
              >
                <X size={18} />
              </button>

              <div className="dept-hero-top">
                <span className="dept-badge-yellow">
                  {activeStory.outcomeBadge}
                </span>
                <span className="dept-badge-glass">{activeStory.category}</span>
                <span className="dept-badge-glass">
                  <Star
                    size={12}
                    fill="#FFD43B"
                    color="#FFD43B"
                    style={{ marginRight: 4, verticalAlign: 'middle' }}
                  />
                  {activeStory.rating}.0 Verified Review
                </span>
              </div>

              <h2>
                {activeStory.patient} — {activeStory.treatment}
              </h2>
              <p className="dept-hero-sub">
                {activeStory.city} • {activeStory.age} • Treated at{' '}
                {activeStory.hospital}
              </p>

              <div className="dept-kpi-row">
                <div className="dept-kpi">
                  <Stethoscope size={15} />
                  <span>{activeStory.doctor}</span>
                </div>
                <div className="dept-kpi">
                  <Building2 size={15} />
                  <span>Stay: {activeStory.hospitalStay}</span>
                </div>
                <div className="dept-kpi">
                  <Activity size={15} />
                  <span>Recovery: {activeStory.recoveryTime}</span>
                </div>
              </div>
            </div>

            <div className="modal-body dept-modal-body">
              <div className="dept-info-card" style={{ marginBottom: 16 }}>
                <Quote size={24} color="#20B8AE" style={{ marginBottom: 8 }} />
                <p
                  style={{
                    fontSize: '0.98rem',
                    fontStyle: 'italic',
                    lineHeight: 1.7,
                  }}
                >
                  &ldquo;{activeStory.quote}&rdquo;
                </p>
              </div>

              <h4 style={{ marginBottom: 12 }}>
                3-Stage Clinical Recovery Timeline
              </h4>
              <div className="story-timeline-grid">
                {activeStory.timeline.map((step, i) => (
                  <div key={step.stage} className="dept-info-card">
                    <span className="story-stage-num">Stage {i + 1}</span>
                    <h4 style={{ margin: '6px 0 6px', fontSize: '0.94rem' }}>
                      {step.stage}
                    </h4>
                    <p style={{ fontSize: '0.84rem', lineHeight: 1.55 }}>
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="dept-bottom-cta">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <ThumbsUp size={16} color="#009C95" />
                  <span style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                    Verified Teztecch Patient Outcome
                  </span>
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() =>
                    handleBookSafe({
                      doctor: activeStory.doctor,
                      speciality: activeStory.speciality,
                      hospital: activeStory.hospital,
                    })
                  }
                >
                  <CalendarPlus size={14} /> Consult {activeStory.doctor}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          MODAL 2: SHARE YOUR PATIENT STORY FORM
         ========================================================= */}
      {shareModalOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setShareModalOpen(false)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Share Your Teztecch Recovery Story</h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setShareModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              {submitSuccess ? (
                <div className="dispatch-confirmed">
                  <CheckCircle2 size={42} color="#009C95" />
                  <h4>Thank You for Sharing Your Story!</h4>
                  <p style={{ fontSize: '0.88rem' }}>
                    Your recovery story is now live in the{' '}
                    <strong>Stories of Trust</strong> showcase to inspire other
                    patients and families.
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setShareModalOpen(false)}
                  >
                    View Published Story
                  </button>
                </div>
              ) : (
                <form onSubmit={handleShareSubmit}>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Your Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Priya Deshmukh"
                        value={storyForm.patient}
                        onChange={(e) =>
                          setStoryForm((p) => ({ ...p, patient: e.target.value }))
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label>City</label>
                      <input
                        type="text"
                        placeholder="e.g., Nagpur"
                        value={storyForm.city}
                        onChange={(e) =>
                          setStoryForm((p) => ({ ...p, city: e.target.value }))
                        }
                      />
                    </div>
                  </div>

                  <div className="form-grid">
                    <div className="form-group">
                      <label>Treatment Category</label>
                      <select
                        value={storyForm.treatment}
                        onChange={(e) =>
                          setStoryForm((p) => ({
                            ...p,
                            treatment: e.target.value,
                          }))
                        }
                      >
                        {STORY_FILTERS.filter((f) => f !== 'All Stories').map(
                          (cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Treating Doctor</label>
                      <select
                        value={storyForm.doctor}
                        onChange={(e) =>
                          setStoryForm((p) => ({ ...p, doctor: e.target.value }))
                        }
                      >
                        {DOCTORS.map((d) => (
                          <option key={d.id} value={d.name}>
                            {d.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-grid">
                    <div className="form-group">
                      <label>Hospital Campus</label>
                      <select
                        value={storyForm.hospital}
                        onChange={(e) =>
                          setStoryForm((p) => ({
                            ...p,
                            hospital: e.target.value,
                          }))
                        }
                      >
                        {HOSPITALS.map((h) => (
                          <option key={h.id} value={h.name}>
                            {h.city} – {h.name.split(',')[0]}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Experience Rating</label>
                      <select
                        value={storyForm.rating}
                        onChange={(e) =>
                          setStoryForm((p) => ({ ...p, rating: e.target.value }))
                        }
                      >
                        <option value={5}>5 Stars – Exceptional Care</option>
                        <option value={4}>4 Stars – Very Good</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Your Experience &amp; Recovery Note *</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Tell others how your diagnosis, surgery, or recovery went..."
                      value={storyForm.quote}
                      onChange={(e) =>
                        setStoryForm((p) => ({ ...p, quote: e.target.value }))
                      }
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ width: '100%' }}
                  >
                    <Send size={15} /> Publish My Story
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}