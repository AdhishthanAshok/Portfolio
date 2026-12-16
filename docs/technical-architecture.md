# Technical Architecture

This document covers the runtime stack, build tooling, project directory structure, routing, global application shell, third-party integrations, and static asset inventory.

---

## 1. Frameworks, Libraries & Dependencies

Defined in `package.json` (`name: "my_portfolio"`, `version: "0.0.0"`, `type: "module"`):

### Production Dependencies
| Package | Version | Usage in Codebase |
| :--- | :--- | :--- |
| `react` / `react-dom` | `^18.2.0` | Core UI library and DOM renderer (`src/main.jsx`) |
| `react-router-dom` | `^6.23.1` | Client-side routing via `BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink` (`src/App.jsx`, `src/routes/Path.jsx`, `src/components/Navbar.jsx`, `src/pages/Home.jsx`) |
| `@emailjs/browser` | `^4.3.3` | Sends contact form submissions directly from the browser (`src/pages/ContactMe.jsx`) |
| `@vercel/analytics` | `^1.5.0` | Renders `<Analytics />` globally inside `App` (`src/App.jsx`) |
| `lucide-react` | `^0.513.0` | SVG icons in `AboutMe.jsx`, `RecentActivities.jsx`, and `ContactMe.jsx` |
| `typewriter-effect` | `^2.21.0` | Animated role/domain typing effect on the Home hero (`src/pages/Home.jsx`) |
| `vite-plugin-env-compatible` | `^2.0.1` | Loaded as a Vite plugin in `vite.config.js` alongside `import.meta.env` usage |
| `@radix-ui/react-switch` | `^1.0.3` | **Installed in `package.json` but unused** across `src/` |

### Dev Dependencies & Tooling
- **Bundler:** `vite` (`^5.2.0`) with `@vitejs/plugin-react` (`^4.2.1`) and `vite-plugin-env-compatible` (`^2.0.1`).
- **CSS Processing:** `tailwindcss` (`^3.4.4`), `postcss` (`^8.4.38`), `autoprefixer` (`^10.4.19`).
- **Linting:** `eslint` (`^8.57.0`) with `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`.
- **NPM Scripts (`package.json`):**
  - `npm run dev` — `vite`
  - `npm run build` — `vite build`
  - `npm run lint` — `eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0`
  - `npm run preview` — `vite preview`

---

## 2. Configuration Files

- **`index.html`**:
  - Sets Open Graph metadata (`og:site_name`: `"My Portfolio"`, `og:title`: `"Adhishthan Ashok"`, `og:description`: `"Software Engineer"`, `og:image`: `"https://iili.io/3l3Qjmx.png"`, `og:type`: `"website"`).
  - Sets favicon to `/AA_New.png` (`public/AA_New.png`) and `<title>` to `"Adhishthan's Portfolio"`.
  - Loads Google Font `Montserrat` (`100..900` weights, normal & italic) and external stylesheet `https://cdn.jsdelivr.net/gh/dheereshagrwal/colored-icons@1.7.5/src/app/ci.min.css` (note: `ci` classes from `colored-icons` are not currently referenced in `src/`).
  - Applies inline `html { transition: background-color 0.5s ease, color 0.5s ease; }` and `<body class="smooth-scroll">`.
- **`vite.config.js`**: Registers `react()` and `envCompatible()` plugins. No custom path aliases, proxy rules, or build overrides are configured.
- **`tailwind.config.js`**: Sets `darkMode: "class"` and `content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"]` (no custom theme extensions or plugins).
- **`postcss.config.js`**: Enables `tailwindcss` and `autoprefixer`.
- **`.eslintrc.cjs`**: Extends `eslint:recommended`, `plugin:react/recommended`, `plugin:react/jsx-runtime`, `plugin:react-hooks/recommended` for `es2020` browser modules. Disables `react/jsx-no-target-blank` (allowing `target="_blank"` without `rel="noopener noreferrer"` in several components) and warns on non-component exports via `react-refresh/only-export-components`.
- **`.vercel/project.json`**: Links the repository to Vercel project `adhishthan-ashok` (`projectId: prj_5hSQJ4W4mMpL7u14NcHQTehnmhIr`). No `vercel.json` rewrite config is present in the repo (deep-link SPA routing behavior on Vercel is **undocumented** in-repo).

### Environment Variables (`.env`)
`.env` is gitignored (`.gitignore`) and defines three EmailJS keys consumed in `src/pages/ContactMe.jsx` via `import.meta.env`:
- `VITE_REACT_APP_EMAILJS_SERVICE_ID`
- `VITE_REACT_APP_EMAILJS_TEMPLATE_ID`
- `VITE_REACT_APP_EMAILJS_PUBLIC_KEY`

---

## 3. Directory Structure

```text
├── .vercel/project.json        # Vercel project linkage
├── font/                       # Local .otf font files (currently unreferenced in code)
├── public/                     # Static public assets served at root (favicon, project screenshots)
├── src/
│   ├── main.jsx                # React root mount + global CSS import
│   ├── App.jsx                 # BrowserRouter, Analytics, Navbar, Routes, Footer shell
│   ├── Constants/
│   │   └── Experience.js       # Data arrays/objects for Experience page
│   ├── Styles/
│   │   ├── index.css           # Tailwind directives, Montserrat body font, .paused utility
│   │   └── Home.css            # Tooltip styles & animated gradient text keyframes
│   ├── assets/                 # Bundled image assets imported by components
│   ├── components/
│   │   ├── Navbar.jsx          # Top navigation bar + mobile menu + Theme toggle
│   │   ├── Footer.jsx          # Bottom bar: socials, JokeOfTheDay, BuyMeACoffee, credit
│   │   ├── JokeOfTheDay.jsx    # Interactive programming joke modal (Official Joke API)
│   │   ├── BuyMeACoffeeButton.jsx
│   │   ├── AboutmeCard.jsx     # Timeline milestone card for AboutMe
│   │   ├── ProjectCard.jsx     # Project showcase card for Projects
│   │   ├── Home/               # Home-specific sections (Resume, RecentActivities, RegularActivities)
│   │   ├── Experience/         # CompanyLogo, ExperienceCard
│   │   └── Skills/             # 6 skill category grids (Programming, Backend, Frontend, Database, Tools, CourseWork)
│   ├── pages/                  # Route-level page components (6 pages)
│   ├── routes/
│   │   └── Path.jsx            # Route definitions returned as an array of <Route> elements
│   └── theme/
│       └── Theme.jsx           # Dark/light mode state & animated circular reveal toggle
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── .eslintrc.cjs
```

---

## 4. Entry Point, Routing & Component Hierarchy

### Entry & Shell (`src/main.jsx`, `src/App.jsx`, `src/routes/Path.jsx`)
1. `src/main.jsx` imports `./Styles/index.css` and mounts `<App />` inside `<React.StrictMode>` on `#root`.
2. `src/App.jsx` wraps the application in `<BrowserRouter>` (`Router`) and renders a root `<div className="App dark:bg-gray-900 transition-colors duration-300 bg-gray-100">`:
   - `<Navbar />` (persistent top navigation)
   - `<Analytics />` (`@vercel/analytics/react`)
   - `<Routes>{Path()}</Routes>` (note: `Path` is invoked as a function returning an array of `<Route>` elements rather than a `<Path />` component, because React Router v6 requires `<Route>` elements as direct children of `<Routes>`).
   - `<Footer />` (persistent bottom footer)
3. **Catch-all / 404 Route:** None defined in `src/routes/Path.jsx`. Unmatched paths render an empty `<Routes>` slot between `<Navbar />` and `<Footer />`.

```text
App (BrowserRouter)
├── Navbar
│   ├── Logo Link -> "/"
│   ├── Theme (dark/light toggle)
│   └── NavLinks ("/", "/experience", "/skills", "/projects", "/about-me", "/contact-me")
├── Analytics (@vercel/analytics)
├── Routes (Path())
│   ├── "/"            -> Home (Typewriter, Resume, RecentActivities, RegularActivities)
│   ├── "/experience"  -> Experience (CompanyLogo, ExperienceCard)
│   ├── "/skills"      -> TechStack (Programming, Backend, Frontend, Database, Tools, CourseWork)
│   ├── "/projects"    -> Projects (ProjectCard)
│   ├── "/about-me"    -> AboutMe (AboutmeCard)
│   └── "/contact-me"  -> ContactMe (Popup, InputField, LocationItem, Spinner)
└── Footer
    ├── Social icon links (GitHub, LinkedIn, LeetCode, WhatsApp)
    ├── JokeOfTheDay (fetches external joke API + modal)
    ├── BuyMeACoffeeButton
    └── Author credit
```

---

## 5. Global Shell Components

### `Navbar` (`src/components/Navbar.jsx`)
- **Structure:** `<nav>` with `max-w-screen-xl mx-auto p-6 flex flex-wrap items-center justify-between`.
- **Left:** Brand `<Link to="/">` displaying `src/assets/new_logo.png` (`h-16`, `alt="Adhishthan Logo"`).
- **Right (`md:order-2`):** Renders `<Theme />` (`src/theme/Theme.jsx`) and a mobile hamburger `<button>` (`md:hidden`, toggles `isMenuOpen` state, `aria-expanded` & `aria-label="Toggle menu"`).
- **Navigation Links (`#navbar-cta`):** Collapsed (`hidden`) on mobile unless `isMenuOpen` is `true`; always `md:block` and horizontal (`md:flex-row md:space-x-8`) from `md` (`768px`) upward.
  - Links: `Home` (`/`), `Experience` (`/experience`), `Skills` (`/skills`), `Projects` (`/projects`), `About Me` (`/about-me`), `Contact Me` (`/contact-me`).
  - **Implementation Note:** All 6 `<NavLink>` elements pass `activeclassname="bg-blue-700 text-white"` (lowercase prop, legacy React Router v5 syntax). In React Router v6, `NavLink` uses a function `className={({ isActive }) => ...}` for active styling, so `activeclassname` does not apply active classes dynamically and instead renders as an HTML attribute. Clicking a link on mobile does not reset `isMenuOpen` to `false`.

### `Footer` (`src/components/Footer.jsx`)
- **Layout:** `flex flex-col md:flex-row gap-5 justify-center items-center md:justify-between text-center py-5 md:text-right`.
- **Social Links (`ml-5`):** Four `icons8.com` icons with `hover:scale-125 transition-all duration-100`:
  - GitHub (`https://github.com/AdhishthanAshok`)
  - LinkedIn (`https://www.linkedin.com/in/adhishthanashok/`)
  - LeetCode (`https://leetcode.com/u/adhishthanashok/`)
  - WhatsApp (`https://wa.me/9068287133?text=...` with prefilled inquiry message)
- **Interactive & CTA Children:**
  - `<JokeOfTheDay />` (`src/components/JokeOfTheDay.jsx`): Button that fetches a random programming joke from `https://official-joke-api.appspot.com/jokes/programming/random` and opens a fixed full-screen modal (`fixed inset-0`). Displays `joke.setup`, a `"Reveal Punchline!"` button (500ms delay using `isShaking` state and `animate-shake` class before setting `revealPunchline = true`), `"Another Joke?"` to fetch again, and `"Close"`. Errors are logged via `console.error` with no user-facing error UI.
  - `<BuyMeACoffeeButton />` (`src/components/BuyMeACoffeeButton.jsx`): Links to `https://buymeacoffee.com/adhishthanashok` wrapping `src/assets/buymeacoffee.png` (`h-10 w-32 hover:scale-110`).
- **Attribution:** `<p>` text `"Created by Adhishthan Ashok ☘️"` (`text-xs font-bold text-gray-800 dark:text-green-300`).

---

## 6. Asset Inventory

### Used Assets
- `public/AA_New.png` — Favicon (`index.html`).
- `public/PROJ3.png` – `public/PROJ8.png` — Active project card thumbnails (`src/pages/Projects.jsx`).
- `src/assets/new_logo.png` — Navbar brand logo (`Navbar.jsx`).
- `src/assets/moon.png`, `src/assets/sun.png` — Theme toggle icons (`Theme.jsx`).
- `src/assets/New_Profile_Pic.png` — Hero avatar (`Home.jsx`).
- `src/assets/down_arrow.gif` — Animated arrow indicator (`Projects.jsx`).
- `src/assets/buymeacoffee.png` — Footer coffee CTA (`BuyMeACoffeeButton.jsx`).

### Unused / Commented-Out Assets in Repository
- `public/PROJ1.png`, `public/PROJ2.png` — Referenced only in commented-out JSX in `src/pages/Projects.jsx`.
- `public/vite.svg` — Default Vite icon; unreferenced.
- `src/assets/NextJS_Logo.png`, `src/assets/react.svg`, `src/assets/tecore.png` — Unreferenced in `src/`.
- `font/LetteraMonoLLCondLight-Regular.otf`, `font/Ndot-55.otf`, `font/NType82-Regular.otf`, `font/NType82Mono-Regular.otf` — Local font files; no `@font-face` rules load them.
