# Portfolio Documentation Index

This `docs/` directory captures the actual implementation, architecture, content, styling, and conventions of the **Adhishthan Ashok** portfolio website (`my_portfolio`) so future AI coding agents and contributors can navigate and modify the codebase safely.

> **Verification Policy:** All documentation in this directory is derived directly from the repository source files. Items controlled outside the repository (such as external EmailJS template configurations or hosted Google Drive files) are explicitly marked as **undocumented**.

---

## Documentation Map

| Document | Scope | Primary Source Files |
| :--- | :--- | :--- |
| [Technical Architecture](./technical-architecture.md) | Tech stack, dependencies, configs, routing, app shell (`Navbar`, `Footer`), environment variables, and asset inventory | `package.json`, `index.html`, `vite.config.js`, `src/App.jsx`, `src/routes/Path.jsx`, `src/components/Navbar.jsx`, `src/components/Footer.jsx` |
| [Global Styling & Design System](./design-system.md) | Dark/light theme toggle, color palettes, typography, breakpoints, CSS animations, and shared UI patterns | `tailwind.config.js`, `src/theme/Theme.jsx`, `src/Styles/index.css`, `src/Styles/Home.css` |
| [Home](./home.md) | Hero section, typewriter titles, profile image loading, resume download flow, achievements, and live metrics | `src/pages/Home.jsx`, `src/components/Home/Resume.jsx`, `src/components/Home/RecentActivities.jsx`, `src/components/Home/RegularActivities.jsx` |
| [About Me](./about-me.md) | Personal milestones timeline ("My Journey"), alternating card layout, and timeline data | `src/pages/AboutMe.jsx`, `src/components/AboutmeCard.jsx` |
| [Experience](./experience.md) | Company logo strip, current vs. previous roles, alternating experience cards, and experience constants | `src/pages/Experience.jsx`, `src/Constants/Experience.js`, `src/components/Experience/CompanyLogo.jsx`, `src/components/Experience/ExperienceCard.jsx` |
| [Skills](./skills.md) | Tech stack categories, icon grid, hover tooltips, and learning note banner | `src/pages/TechStack.jsx`, `src/components/Skills/*.jsx` |
| [Projects](./projects.md) | Learning banner, active and commented-out project cards, tech stacks, and demo/code links | `src/pages/Projects.jsx`, `src/components/ProjectCard.jsx`, `public/PROJ*.png` |
| [Contact Me](./contact-me.md) | Social links, location/phone items, EmailJS contact form, state machine, and modal popup | `src/pages/ContactMe.jsx`, `.env` |

---

## Quick Route & Page Overview

| Route | Component | Page Title / Heading | Link in Navbar |
| :--- | :--- | :--- | :--- |
| `/` | `Home` (`src/pages/Home.jsx`) | `Adhishthan Ashok` | `Home` |
| `/experience` | `Experience` (`src/pages/Experience.jsx`) | `Professional Experience` | `Experience` |
| `/skills` | `TechStack` (`src/pages/TechStack.jsx`) | `Tech Stack` | `Skills` |
| `/projects` | `Projects` (`src/pages/Projects.jsx`) | `ProJectS` | `Projects` |
| `/about-me` | `AboutMe` (`src/pages/AboutMe.jsx`) | `My Journey` | `About Me` |
| `/contact-me` | `ContactMe` (`src/pages/ContactMe.jsx`) | `Social Links :` + Contact Form | `Contact Me` |

---

## Key Codebase Conventions

- **Framework & Build:** React 18 SPA bundled with Vite 5 (`"type": "module"`).
- **Styling:** Utility-first Tailwind CSS v3 (`darkMode: "class"`) supplemented by two small CSS files (`src/Styles/index.css`, `src/Styles/Home.css`) and one component-scoped `<style>` tag in `src/components/Home/Resume.jsx`.
- **State Management:** Local React `useState` / `useRef` / `useEffect` per component; no global state library (Redux/Context) is used.
- **Data Storage:** Static content is hardcoded directly inside page/component JSX (`Home`, `AboutMe`, `Projects`, `Skills/*`, `Footer`, `ContactMe`) or extracted into `src/Constants/Experience.js` (`Experience`).
- **Dark Mode Default:** Dark mode is enabled by default (`useState(true)` in `src/theme/Theme.jsx`), toggling the `dark` class on `document.documentElement`.
