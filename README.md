<div align="center">

# TEZTECCH HEALTHCARE
### *Healthcare for Good. Today. Tomorrow. Always.*

[![Live Demo](https://img.shields.io/badge/🌐_Live_Deployment-teztecch--healthcare.vercel.app-009C95?style=for-the-badge)](https://teztecch-healthcare.vercel.app)
[![GitHub Repo](https://img.shields.io/badge/GitHub-Nikhil--Captainn-181717?style=for-the-badge&logo=github)](https://github.com/Nikhil-Captainn/teztecch-healthcare)

![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Lucide Icons](https://img.shields.io/badge/Lucide_React-Icons-F56565?style=for-the-badge)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

![Status](https://img.shields.io/badge/Status-Production_Ready-22C55E?style=flat-square)
![Theme](https://img.shields.io/badge/Theme-Light_%26_Dark_Mode-8B5CF6?style=flat-square)
![Accreditation](https://img.shields.io/badge/Network-4_JCI_%7C_33_NABH_Centres-FFD43B?style=flat-square)
![Emergency](https://img.shields.io/badge/24x7_Emergency-1066-DC2626?style=flat-square)

---

**Teztecch Healthcare** is a full-featured, multi-speciality digital healthcare web application uniting **36+ pan-India facilities**, interactive **3D satellite & floor-by-floor campus maps**, a **3-step appointment booking wizard**, a **6-tab digital patient portal**, and a **live multi-API medical newsroom**—all wrapped in a responsive Light/Dark UI.

</div>

---

## ✨ Key Modules & Interactive Features

### 🟢 1. Smart Hero & Care Command Console (`Hero.jsx`)
* **Auto-Advancing 3-Slide Showcase:** Highlights JCI/NABH Centres of Excellence, Robotic Surgery & Genomic Oncology, and 24x7 Green Corridor Emergency Units (pauses on hover).
* **Global Categorized Live Search:** Instant search across **Doctors, Specialities, Hospitals, and Procedures** with trending quick-chips.
* **3-Tab Interactive Smart Care Console:**
  * **Network:** Live metrics (`36+ Facilities`, `6,150+ Beds`, `400+ Labs`, `17,900+ Caregivers`) + instant Video Consult & Cost Estimate triggers.
  * **Symptom Guide:** Smart symptom router mapping common symptoms (*Chest Pain, Knee Stiffness, Migraine, Kidney Stone, Breathing, Oncology*) directly to the right department and specialist.
  * **Quick Callback:** Express 15-minute patient coordinator callback form with reference ID generation.
* **8-Card Quick Action Dock & Built-In Hubs:**
  * 🚨 **24x7 Emergency & ACLS Ambulance Hub:** Direct dispatch form + **F.A.S.T. Stroke Recognition** guide.
  * 📋 **Preventive Health Checkup Packages:** Filterable NABL diagnostic packages (*Essential Wellness ₹1,999*, *Cardiac Shield ₹4,499*, *Master Full-Body ₹6,999*, *Senior Platinum ₹5,499*).

---

### 🔵 2. Specialist Doctor Portfolios (`DoctorsSection.jsx`)
* **Advanced Filtering & Sorting:** Search by name, degree (`DM/MCh`), or procedure; filter by Speciality, Hospital, *Available Today*, *Video Consult Ready*, or *20+ Yrs Senior Directors*; sort by Experience, Rating, or Fee.
* **Doctor Shortlisting:** Heart/save favorite doctors and click live time slots directly from cards.
* **Full 5-Tab Doctor Portfolio Modal:**
  1. **About & Expertise:** Biography, care philosophy, OPD chamber details, and consultation modes.
  2. **Education & Career:** Academic degrees, international fellowships, and clinical leadership timeline.
  3. **Awards & Research:** Clinical honours, medical society memberships, and peer-reviewed publications.
  4. **Patient Reviews:** Verified ratings breakdown and patient testimonials.
  5. **OPD Schedule & Book:** Interactive 5-day date strip, In-Person/Video mode toggle, and slot picker.

---

### 🟣 3. Interactive 3D Hospital Network (`HospitalsSection.jsx`)
Showcases **6 Pan-India Flagship Hubs** (*Nagpur HQ, Mumbai – Mulund, Gurugram, New Delhi – Vasant Kunj, Bengaluru – Bannerghatta, Kolkata – Anandapur*):
* **3-Mode Campus Explorer:** Switch live between **3D Satellite View**, **Street Map**, and an interactive **3D Isometric Campus Floor Guide** (Ground Floor ER to Floor 4 Executive/Transplant Suites).
* **5-Tab Hospital Campus Modal:** Overview & Facilities, 3D Map & Airport/Railway Transit Directions, 3D Tower Guide, Campus Specialists, and Room Categories & Indicative Tariffs.

---

### 🟡 4. 3-Step Appointment Booking Wizard (`BookingModal.jsx`)
* **Step 1:** Choose Consultation Mode (*In-Person OPD, Video Tele-Consultation, or Free Cost Estimate / Second Opinion*), Hospital, Speciality, and Doctor.
* **Step 2:** Pick from a 5-day quick date strip or custom calendar, available time slots, and Payment/TPA Insurance preference.
* **Step 3:** Patient details with one-click **Demo UHID (`TZ-2026-101`)** autofill and clinical notes.
* **Live Summary Sidebar & Printable Pass:** Displays real-time fee and appointment details, and generates a **Printable Digital Appointment Pass** upon confirmation.

---

### 🟠 5. 6-Tab Digital Patient Portal (`PatientPortalModal.jsx`)
A complete `localStorage`-backed patient health locker:
| Tab | Capabilities |
| :--- | :--- |
| **📊 Dashboard** | Next scheduled visit card, quick shortcuts, and an editable **Personal Health Vitals Tracker** (BP, Heart Rate, Fasting Sugar, Weight & SpO2). |
| **📅 Appointments** | Filter/search bookings, **inline Reschedule drawer**, Cancel with confirmation, and Print Appointment Slip. |
| **🧪 Lab Reports** | Search by UHID (`TZ-2026-101`), expand **NABL Biomarker tables**, Print/PDF reports, and **Add External Lab Reports**. |
| **💊 Prescriptions** | Digital E-Prescriptions with dosage timings, doctor's advice, and **1-click Pharmacy Refill** ordering. |
| **🧾 Billing & Invoices** | Itemized hospital invoices, **online payment simulation**, and printable Tax Invoices. |
| **🪪 UHID & Family Card** | Metallic **Digital UHID / ABHA Health Card** (copyable UHID), linked family profiles, and editable Medical Safety & TPA details. |

---

### 🔴 6. Live Health Newsroom & Multi-API Wire (`NewsAndBlogs.jsx`)
* **Multi-API Live Feed:** Blends Teztecch Newsroom articles with real-time medical headlines from up to **5 live news APIs** via a built-in **API Key Manager**.
* **Breaking News Wire Ticker:** Live scrolling headlines with topic filter chips (*Cardiology, Oncology, Neurology, Robotic Surgery, Diabetes, Wellness*).
* **Full Magazine Reader Modal:** Adjustable font size (`A-` / `A+`), bookmarking (`Saved` tab), one-click link sharing, and direct specialist consultation CTA.

---

### 🩵 7. Stories of Trust & 6-Step Care Journey (`PatientStories.jsx`)
* **Verified Recovery Case Studies:** Category-filtered patient stories with **3-Stage Clinical Recovery Timelines**, applause/heart counters, and a **"Share Your Story"** form that publishes directly to the showcase.
* **Founder Leadership Vision Spotlight:** Interactive vision pillars (*Compassionate Care, Digital & Robotic Precision, Nagpur to Pan-India*).
* **Interactive 6-Step Care Journey & Concierge Desk:** Clickable step-by-step patient roadmap plus an Outstation & International Patient Concierge banner.

---

## 🎨 Design System & Brand Palette

| Color | Hex | Usage |
| :--- | :--- | :--- |
| **Teztecch Primary Teal** | `#009C95` | Primary buttons, icons, clinical accents, borders |
| **Deep Clinical Teal** | `#003B3A` / `#064E4B` | Hero gradients, headings, dark accents |
| **Warm Gold / Yellow** | `#FFD43B` | Highlight badges, ratings, secondary CTAs |
| **Mint Surface** | `#D9F3F0` | Soft card backgrounds, table headers, badges |
| **Emergency Red** | `#B91C1C` | 24x7 Emergency hub, ACLS ambulance alerts |
| **Light & Dark Mode** | `data-theme` | Persistent theme toggle in `Navbar.jsx` |

---

## 🛠️ Tech Stack & Project Structure

```text
teztecch-healthcare/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── App.jsx                      # Root state, theme toggle, modals & toasts
    ├── main.jsx                     # React entry point
    ├── styles/
    │   └── theme.css                # Light/Dark CSS variables & responsive layout
    ├── data/
    │   └── mockData.js              # Hospitals, doctors, specialities, stories & assets
    ├── services/
    │   ├── backendService.js        # LocalStorage booking, report & newsletter engine
    │   └── newsApiService.js        # Multi-provider live health news API aggregator
    └── components/
        ├── Navbar.jsx               # Emergency top bar, navigation & theme toggle
        ├── Hero.jsx                 # Multi-slide banner, search, console, ER & packages
        ├── SpecialitiesSection.jsx  # Centres of Excellence & procedure details
        ├── DoctorsSection.jsx       # Filterable directory & 5-tab doctor portfolios
        ├── HospitalsSection.jsx     # 3D satellite map, 3D tower guide & campus modal
        ├── NewsAndBlogs.jsx         # Live news wire, API manager & magazine reader
        ├── PatientStories.jsx       # Recovery timelines, founder vision & care journey
        ├── BookingModal.jsx         # 3-step booking wizard & printable pass
        ├── PatientPortalModal.jsx   # 6-tab digital health portal & UHID card
        └── Footer.jsx               # City hub switcher, ecosystem links & legal modals
