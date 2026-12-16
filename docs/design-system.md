# Global Styling & Design System

This document captures the theming mechanism, color tokens, typography, spacing, responsive breakpoints, animations, and reusable visual patterns observed across the portfolio codebase.

---

## 1. Theme System (`src/theme/Theme.jsx` & `tailwind.config.js`)

- **Strategy:** Tailwind CSS class-based dark mode (`darkMode: "class"` in `tailwind.config.js`).
- **Default State:** `darkMode` initializes to `true` in `Theme.jsx` (`useState(true)`). It is not persisted in `localStorage` and does not read `prefers-color-scheme` on mount.
- **DOM Sync:** A `useEffect` toggles the `"dark"` class on `document.documentElement` whenever `darkMode` changes.
- **Toggle Button UI:** Renders a button (`p-2 rounded-lg bg-gray-100 text-gray-900 hover:bg-gray-200 dark:bg-gray-900 dark:text-gray-100 dark:hover:bg-gray-700`) containing a `w-10 h-10` icon (`src/assets/sun.png` when `darkMode` is `true`, `src/assets/moon.png` when `false`).
- **Circular Reveal Transition:**
  - On non-Safari browsers supporting `document.body.animate` (Web Animations API), `toggleDarkMode` computes the button center `(x, y)` and `maxRadius = Math.hypot(maxX, maxY)` inside `requestAnimationFrame`, then animates `document.body`'s `clipPath` from `circle(0px at x y)` to `circle(maxRadius at x y)` over `1200ms` (`easing: "ease-out"`).
  - Safari (`/^((?!chrome|android).)*safari/i.test(navigator.userAgent)`) skips the `clipPath` animation and relies on CSS transitions (`html { transition: background-color 0.5s ease, color 0.5s ease; }` in `index.html`).

---

## 2. Color Palette

The application uses two distinct page-surface color palettes:

### Palette A: Classic Gray Surfaces (`App`, `Navbar`, `Home`, `TechStack`, `Projects`, `ContactMe`, `Footer`)
| Role | Light Mode | Dark Mode |
| :--- | :--- | :--- |
| Page Background | `bg-gray-100` | `dark:bg-gray-900` |
| Card / Surface | `bg-white` (`bg-opacity-90` on Contact) | `dark:bg-gray-800` |
| Input Field | `bg-gray-100 border-gray-300` | `dark:bg-gray-700 dark:border-gray-600` |
| Primary Text | `text-gray-900` / `text-black` | `dark:text-white` |
| Secondary Text | `text-gray-700` / `text-gray-800` | `dark:text-gray-400` / `dark:text-gray-200` |
| Accent / Interactive | `text-indigo-600`, `bg-blue-500`, `bg-green-400` | `dark:text-indigo-400`, `dark:text-green-300` |

### Palette B: Modern Slate/Zinc Surfaces with Ambient Glows (`Experience`, `AboutMe`)
| Role | Light Mode | Dark Mode |
| :--- | :--- | :--- |
| Page Background | `bg-zinc-50` | `dark:bg-slate-950` |
| Glassmorphic Card | `bg-white/70` or `bg-white/80` (`border-slate-200`) | `dark:bg-white/[0.03]` or `dark:bg-white/5` (`dark:border-white/10`) |
| Primary Heading | `text-slate-900` | `dark:text-white` |
| Body Text | `text-slate-600` | `dark:text-slate-300` / `dark:text-slate-400` |
| Accent / Badges | `indigo-600`, `indigo-500/10`, `purple-600` | `indigo-400`, `indigo-500/20`, `purple-400` |
| Ambient Blur Orbs | `bg-indigo-500/5` or `10`, `bg-purple-500/5` or `10` | `dark:bg-indigo-600/10`, `dark:bg-purple-600/10` |

### Gradient Text Treatments
- **Animated 3-stop gradient** (`TechStack`, `Projects`, `ContactMe`):
  `bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-transparent bg-clip-text animated-gradient-text`
- **Static 2-stop gradient** (`AboutMe`, `Experience` headings):
  `text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400`

---

## 3. Typography

- **Primary Font Family (`src/Styles/index.css` & `index.html`):** `"Montserrat", sans-serif` loaded from Google Fonts with weights `100`–`900` (normal & italic). `body` sets `font-weight: 400`, `font-style: normal`, `font-optical-sizing: auto`.
- **Unused Local Fonts:** Four `.otf` files exist in `font/` (`LetteraMonoLLCondLight-Regular.otf`, `Ndot-55.otf`, `NType82-Regular.otf`, `NType82Mono-Regular.otf`) but have no `@font-face` declarations anywhere in the codebase.
- **Type Scale Observed:**
  - Page Titles: `text-4xl font-bold` (`TechStack`, `Projects`) or `text-5xl font-extrabold` (`Experience`, `AboutMe`).
  - Section Headings: `text-2xl font-bold italic` (`Skills/*`), `text-3xl font-bold` (`Home` subsections), `text-sm font-bold uppercase tracking-[0.2em]` (`Experience` dividers).
  - Body / Descriptions: `text-sm` (`14px`) to `text-lg` (`18px`) with `leading-relaxed`.
  - Pills / Badges: `text-[10px] md:text-xs` or `text-[10px] md:text-sm font-semibold`.

---

## 4. Layout, Spacing & Responsive Breakpoints

Standard Tailwind CSS v3 breakpoints are used (`sm`: 640px, `md`: 768px, `lg`: 1024px, `xl`: 1280px). No custom breakpoints are configured in `tailwind.config.js`.

| Area | Container Max-Width & Padding | Responsive Behavior |
| :--- | :--- | :--- |
| `Navbar` | `max-w-screen-xl mx-auto p-6` | Hamburger menu below `md`; horizontal link row at `md+` |
| `Home` | `max-w-4xl` hero; full-width stacked sections | Stacked hero below `md`; 2-column hero at `md+`; profile avatar scales `w-40` -> `sm:w-48` -> `md:w-60` -> `lg:w-72` -> `xl:w-80` |
| `AboutMe` | `max-w-6xl mx-auto py-20 px-4` | Full-width timeline cards on mobile; `sm:w-[45%]` alternating left/right around center line at `sm+` |
| `Experience` | `max-w-6xl mx-auto py-20 px-4`; cards `max-w-5xl` | Stacked logo + text below `md`; side-by-side (`md:flex-row` / `md:flex-row-reverse`) at `md+` |
| `TechStack` | `max-w-4xl px-4 md:px-8` per category | `grid-cols-3 gap-10` on mobile; `md:grid-cols-6 md:gap-16` or `md:gap-20` at `md+` |
| `Projects` | `p-10`, `mx-10` | `grid-cols-1` (mobile) -> `md:grid-cols-2` (tablet) -> `lg:grid-cols-3` (desktop) |
| `ContactMe` | `px-4 md:px-6`; form `max-w-3xl mx-auto` | Single-column inputs below `md`; 2-column First/Last Name grid (`md:grid-cols-2`) at `md+` |
| `Footer` | `py-5` | `flex-col text-center` on mobile; `md:flex-row md:justify-between md:text-right` at `md+` |

---

## 5. Custom CSS, Animations & Transitions

### `src/Styles/index.css`
- Imports `@tailwind base;`, `@tailwind components;`, `@tailwind utilities;`.
- Defines `.paused { animation-play-state: paused; }` inside `@layer utilities` (currently unused in JSX).

### `src/Styles/Home.css`
- **CSS Hover Tooltips:** `.tooltip-content` (hidden by default via `visibility: hidden; opacity: 0;`, black `#000` background, `#fff` text, `padding: 8px`, `border-radius: 4px`, `transition: opacity 0.3s`, positioned `bottom: 100%; left: 50%; transform: translateX(-50%); margin-bottom: 8px; z-index: 10`), `.tooltip-arrow` (5px downward CSS border triangle), and `.group:hover .tooltip-content` (`visibility: visible; opacity: 1`). Also declares `.group-hover\:opacity-100`.
- **Animated Gradient Text:** `.animated-gradient-text` sets `background-size: 200% 200%` and runs `@keyframes gradient-animation` (`0%` -> `50%` -> `100%` horizontal `background-position`) infinitely over `0.5s ease`.

### Component-Scoped & Third-Party Animations
- **Theme Transition:** `html` `0.5s ease` (`index.html`), `App` wrapper `transition-colors duration-300`, `AboutMe`/`Experience` `transition-colors duration-500`, plus WAAPI `1200ms` clip-path animation (`Theme.jsx`).
- **Typewriter (`Home.jsx`):** `typewriter-effect` cycling strings with `autoStart: true`, `loop: true`, `delete: false`.
- **Resume Spinner (`src/components/Home/Resume.jsx`):** Inline `<style>` block defines `.spinner` with `@keyframes spin` (`0.8s linear infinite`) and `@media (prefers-color-scheme: dark)` border color override.
- **Contact Form Spinner (`ContactMe.jsx`):** Inline SVG using Tailwind's `animate-spin`.
- **Hover Micro-interactions:** `hover:scale-105`, `hover:scale-110`, `hover:scale-125`, and `grayscale group-hover:grayscale-0` (`Experience` logos).
- **Unconfigured / No-op Class Names Found in Codebase:**
  - `smooth-scroll` (`index.html` `<body>` and `Home.jsx`): Not defined in CSS (Tailwind v3's built-in utility is `scroll-smooth`).
  - `animate-shake` (`JokeOfTheDay.jsx`): Not defined in `tailwind.config.js` or CSS stylesheets.

---

## 6. Reusable Design Patterns

1. **Glassmorphic Cards:** Used across `AboutmeCard`, `ExperienceCard`, and `ActivityCard` (`backdrop-blur-md` or `backdrop-blur-xl`, translucent backgrounds `bg-white/70`–`80` / `dark:bg-white/[0.03]`–`5`, thin borders `border-slate-200 dark:border-white/10`, `rounded-2xl` or `rounded-3xl`).
2. **Underline Accent Bar (`AboutMe`, `Experience`):** Centered `h-1.5 w-24 bg-indigo-500 mx-auto rounded-full shadow-sm` directly beneath `text-5xl font-extrabold` headings.
3. **Pill Badges (`Home`, `AboutmeCard`, `ExperienceCard`):** `rounded-full` with low-opacity tinted background (`bg-green-500/10`, `bg-indigo-500/10`, `bg-indigo-100 dark:bg-indigo-500/20`) and matching subtle border.
4. **Fixed Backdrop Modal (`ContactMe` Popup, `JokeOfTheDay`):** `fixed inset-0 flex items-center justify-center` with translucent black/gray backdrop and centered card.
