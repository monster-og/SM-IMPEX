# SM IMPEX — Corporate Website

**Tagline:** *Building Workforce. Supporting Growth.*

A clean, responsive corporate website built with **HTML, CSS, JavaScript, and React (Vite)** for **SM IMPEX** — covering manpower supply, contract staffing, construction workforce support, online job applications, and a demo admin portal.

## Pages Included
- **Home (`/`)** — Hero banner, operational pillars, company introduction, 6 core services, Why Choose Us, Associated Organisations preview, latest published vacancies, and corporate enquiry form.
- **About Us (`/about`)** — Profile, mission, vision, 4-step operating approach, and core values.
- **Our Services (`/services`)** — Detailed service cards, highlights, and engagement models with pre-filled enquiry links.
- **Associated Organisations (`/clients`)** — Neutral text listings pending verification of relationship labels and branding permissions.
- **Careers (`/careers`)** — Search/filter vacancies, expandable details, and online job application form with resume upload validation (PDF, DOC, DOCX, max 5 MB) and privacy consent.
- **Contact Us (`/contact`)** — Placeholder office/contact details, WhatsApp click-to-chat integration, and corporate enquiry form.
- **Privacy Policy & Disclaimer (`/privacy`)** — Data collection, resume handling, retention/deletion, and disclaimer template.
- **Admin Dashboard (`/admin`)** — Manage vacancies (add/edit/publish/close/delete), candidate applications (filter, status updates, CSV export), and corporate enquiries.

## Tech Stack
- React 19 + Vite
- React Router DOM
- Lucide React Icons
- Vanilla CSS design system (Navy `#0A1F3B`, White, Amber/Gold `#D97706`, Poppins & Inter fonts)

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customization Before Launch
Update placeholder contact details, verified service scope, and organisation relationship permissions in `src/data/siteConfig.js`.

## Admin Demo Note
The current front-end build stores vacancies, applications, and enquiries in browser `localStorage` for demonstration. Before production launch, connect the store actions in `src/store/appStore.jsx` to a secure backend API, database (PostgreSQL or MongoDB), private file storage for resumes, and real authentication over HTTPS.

- **Demo Email:** `admin@smimpex.example`
- **Demo Password:** `SMImpex@2026`
