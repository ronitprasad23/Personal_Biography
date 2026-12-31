# Ronit Prasad — Personal Portfolio Website (Phase 1)

Modern, dark creative, fully responsive personal portfolio frontend for **Ronit Prasad** (**Aspiring Data Analyst & Business Analyst** — MSc IT Student specialising in Data Analytics & Artificial Intelligence).

## Portfolio Sections

- **Hero** — Split layout with studio 3D portrait, designation (`ASPIRING DATA ANALYST & BUSINESS ANALYST`), resume download, and social links.
- **About** — Focused on Data Analytics, Business Analysis, and informed decision-making.
- **Education** — Vertical timeline with expandable SGPA/CGPA slots (`Pending` / `Upcoming`).
- **Tools & Skills** — Visually separated into **Tools & Platforms** (Data Analytics Tools, Data Analysis Libraries, Business Analysis Tools) and **Core Skills** (Data Analytics & Business Analysis).
- **Work & Projects** — Category filters (`All Projects`, `Data Analytics`, `Business Analysis`), 4 Data Analytics projects, 5 Business Analysis Practice Case Studies, and structured **View Details** modals.
- **Certificates & Achievements** — Certificate gallery with preview modal and achievement highlights.
- **Contact** — Direct links + client-side validated contact form (Phase 1).

## Tech Stack

- **React 19** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Motion for React** (`motion`)
- **React Router** (`react-router-dom`)
- **Lucide React** (`lucide-react`)

## Project Structure

```text
src/
  assets/
    images/          # Bundled hero portrait and 5 project thumbnails
    icons/
    fonts/
  components/        # Reusable UI components (Navbar, Footer, Button, Cards, etc.)
  sections/          # Page sections (Hero, About, Education, Skills, Projects, Certificates, Achievements, Contact)
  animations/        # IntroAnimation & ScrollReveal wrappers
  data/              # Local structured content (profile, education, skills, projects, certificates)
  services/          # API config & data access layer ready for Django REST Framework (Phase 2)
  pages/
    Home.jsx
  App.jsx
  main.jsx
  index.css
public/
  Ronit_Prasad_Resume.pdf  # Placeholder PDF — replace with your final resume
```

## Scripts

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Build production bundle to dist/
npm run preview  # Preview production build
```

## Customising Placeholder Content

All editable content lives under `src/data/`:

- `src/data/profileData.js` — email, LinkedIn, GitHub URLs, hero copy, and About Me copy.
- `src/data/educationData.js` — semester-wise SGPA, overall CGPA, and qualifications.
- `src/data/skillsData.js` — technical skill categories and items.
- `src/data/projectsData.js` — project GitHub and live demo URLs, descriptions, and tags.
- `src/data/certificatesData.js` — certificate details, issuer, completion date, and `previewUrl` (image or PDF path).
- `public/Ronit_Prasad_Resume.pdf` — replace with your finalized resume PDF.

## Phase 2 Backend Readiness

The frontend isolates all data access inside `src/services/portfolioService.js` and `src/services/apiConfig.js`. When the Django + Django REST Framework + PostgreSQL backend is ready, set `VITE_API_BASE_URL` and swap each service method with live `fetch` requests without rewriting UI components.
