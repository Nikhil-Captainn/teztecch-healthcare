# Teztecch Healthcare Portal (Fortis-Inspired React Application)

A complete single-link React + Vite healthcare web application modeled on **Fortis Healthcare's** frontend experience and backend workflows, built with the official **Teztecch** brand identity and colour system.

## Quick Start (VS Code)

1. Extract this zip folder and open `teztecch-healthcare` in **VS Code**.
2. Open the integrated terminal (`Ctrl + ~`) and run:
   ```bash
   npm install
   npm run dev
   ```
3. Open the single local link shown in the terminal (default: `http://localhost:5173`).

## Key Features Included

- **Fortis-Inspired Layout with Teztecch Branding**: Teal (`#009C95`), Dark Teal (`#064E4B`), Deep Teal (`#003B3A`), Turquoise (`#20B8AE`), Light Teal (`#D9F3F0`), and Yellow accents (`#FFD43B`).
- **Global Live Search**: Search across Doctors, Specialities, Procedures, and Hospitals right from the hero banner.
- **Centres of Excellence & Medical Procedures**: Interactive speciality cards with detailed procedures modal.
- **Find a Doctor**: Filter doctors by Hospital, Speciality, or Name and book directly.
- **Pan-India Hospital Network**: Regional filtering (West, North, South, East India) with Nagpur flagship hub.
- **News, Clinical Breakthroughs & Blogs**: Uses your provided global news article image URL with full article reader modal.
- **Simulated Backend (`src/services/backendService.js`)**:
  - Book Appointments & Cost Estimates with instant Booking ID generation.
  - Persistent storage via `localStorage`.
  - **Patient Portal (My Bookings & Lab Reports)**: View, reschedule/cancel appointments, and preview diagnostic reports (use demo UHID `TZ-2026-101` or any booked phone number).

## Customizing Your Logo Image

Open `src/data/mockData.js` and paste your `250x234` logo URL into `BRAND_ASSETS.logoUrl`:
```js
export const BRAND_ASSETS = {
  logoUrl: 'https://your-logo-link-here.png',
  newsArticleImg: 'https://th.bing.com/th/id/OIP.7j5Tb-Nqrnybnf-93sg-pgHaIl?w=132&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
};
```
If `logoUrl` is left empty, the app automatically renders a crisp inline Teztecch SVG logo.
