# Home Section

**Route:** `/`  
**Page Component:** `src/pages/Home.jsx`  
**Child Components:**
- `src/components/Home/Resume.jsx`
- `src/components/Home/RecentActivities.jsx` (contains internal `ActivityCard`)
- `src/components/Home/RegularActivities.jsx`

---

## 1. Page Structure & Visual Hierarchy

`Home` renders a centered vertical stack (`flex flex-col items-center bg-gray-100 dark:bg-gray-900 h-auto`) in the following top-to-bottom order:

1. **Engineering Tagline Pill:**
   - Text: `<!-- An Engineer, not a Frameworker -->`
   - Styling: `inline-block px-3 py-1 text-[10px] md:text-sm font-semibold rounded-full bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20`.
2. **Hero Section (`max-w-4xl py-4`):**
   - **Left Column (Introduction & Typewriter):**
     - Greeting: `"Hello, I'm "` (`text-2xl font-bold text-gray-900 dark:text-white`).
     - Name (`<h1>`): `"Adhishthan Ashok"` (`text-3xl font-bold text-indigo-600`).
     - Role Prefix (`<h1>`): `"I do "` (`text-2xl font-bold text-gray-900 dark:text-white`).
     - Animated Role (`<h1>`, `text-2xl font-bold text-indigo-600`): Uses `Typewriter` from `typewriter-effect` (`autoStart: true`, `loop: true`, `delete: false`) cycling through:
       1. `"Backend Systems"`
       2. `"AI & LLM Applications"`
       3. `"Scalable APIs & Microservices"`
       4. `"Real-Time Data Pipelines"`
   - **Right Column (Profile Avatar):**
     - Image: `src/assets/New_Profile_Pic.png` (`alt="Profile"`).
     - Progressive fade-in on load: Local `isLoaded` state starts `false` (`opacity-0 blur-sm`) and flips to `true` (`opacity-100 blur-0`) via `onLoad={handleImageLoad}` with `transition-all duration-500`.
     - Border & Hover: `rounded-full hover:scale-105 border-4 border-gray-100 dark:border-gray-900`.
3. **Resume CTA (`<Resume />`):** Download button directly beneath the hero.
4. **Tech Stack Navigation CTA:** `<Link to="/skills">` wrapping a button (`mt-8 bg-green-400 text-black font-bold py-2 px-4 rounded-lg shadow-lg`) labeled `"Know my Tech Stack"`.
5. **Recent Achievements (`<RecentActivities />`):** 3 glassmorphic achievement cards.
6. **Daily Metrics (`<RegularActivities />`):** Embedded LeetCode and GitHub profile statistics cards.

---

## 2. Subcomponents & Behavior

### `Resume` (`src/components/Home/Resume.jsx`)
- **State:** `loading` (`boolean`, initially `false`).
- **Click Interaction (`handleDownload`):**
  1. Calls `e.preventDefault()` and sets `loading = true`. Button becomes disabled (`opacity-80 cursor-wait`) and displays a CSS spinner + `"Downloading..."`.
  2. After a hardcoded `2000ms` `setTimeout`, sets `loading = false`, dynamically creates an `<a>` element with:
     - `href`: `https://drive.google.com/uc?export=download&id=1TJYRqpklylvsuWxOjhL55KJ69vk77qmx`
     - `download`: `"Adhishthan_Ashok_Resume.pdf"`
  3. Programmatically triggers `link.click()`.
- **Styling:** `bg-blue-500 dark:text-black text-white font-bold py-2 px-4 rounded-lg shadow-lg`. Includes a component-scoped `<style>` tag defining `.spinner` (`@keyframes spin`) and a `@media (prefers-color-scheme: dark)` rule.
- **External Dependency:** The actual contents and access permissions of the Google Drive resume file are **undocumented** in the codebase.

### `RecentActivities` (`src/components/Home/RecentActivities.jsx`)
- **Heading:** `Recent Achievements` (`text-3xl font-bold`, `"Achievements"` highlighted in `text-indigo-600 dark:text-indigo-400`).
- **Internal Component (`ActivityCard`):** Accepts `{ title, description, links, icon: Icon }`. Renders a glassmorphic card (`p-6 md:p-8 rounded-3xl bg-white/70 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 backdrop-blur-xl hover:border-indigo-500/50`) with a left icon container (`hidden sm:flex h-12 w-12 rounded-2xl bg-indigo-500/10`) and action links with Lucide `ExternalLink` icons (`size={14}`).
- **Hardcoded `activities` Array (3 items):**
  1. **Blockchain Research Publication** (`Award` icon) — Published `'Decentralized File Sharing using Blockchain'` at OTCON 4.0 in IEEE Xplore. Links: `"View Paper"` (`https://ieeexplore.ieee.org/document/11070915`), `"View Certificate"` (`https://drive.google.com/file/d/1vOiAuzf1cjIsuejtULYPw86dBrkDcwrr/view`).
  2. **Honors Degree Graduation** (`GraduationCap` icon) — Graduated with B.Tech Honors in Information Technology. Link: `"View Certificate"` (`https://drive.google.com/file/d/1ul-6Qc254aVrbWeRvkv1y6SIRwJpXUKh/view`).
  3. **Project Acquisition & Lead Role** (`DollarSign` icon) — Sold `'Vroom Calling'` to Course Compass (Ed-Tech Startup); appointed Backend Lead. Link: `"GitHub Repo"` (`https://github.com/AdhishthanAshok/Vroom`).

### `RegularActivities` (`src/components/Home/RegularActivities.jsx`)
- **Heading:** `Daily Metrics` (`text-3xl font-bold`, `"Metrics"` in `text-indigo-600 dark:text-indigo-400`).
- **Content:** Two externally hosted dynamic SVG/image cards stacked vertically inside `w-full max-w-md md:max-w-4xl`, each with `hover:scale-105 transition-all` and `mb-10`:
  1. **LeetCode Card:** Links to `https://leetcode.com/u/adhishthanashok`; image `https://leetcard.jacoblin.cool/adhishthanashok?ext=contest` (`w-96`, `alt="Leetcode activity"`).
  2. **GitHub Summary Card:** Links to `https://github.com/AdhishthanAshok`; image `http://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=adhishthanashok&theme=aura_dark` (note: uses `http://` and `alt="Leetcode activity"`).

---

## 3. Responsive Behavior

| Viewport | Hero Layout | Profile Image Size | Activity Card Icon |
| :--- | :--- | :--- | :--- |
| Mobile (`< sm`, `< 640px`) | Vertical stack (`flex-col`), centered text (`text-center mb-8`) | `w-40 h-40` | Hidden (`hidden sm:flex`) |
| Small (`sm`, `640px+`) | Vertical stack, centered text | `sm:w-48 sm:h-48` | Visible (`48px × 48px`) |
| Tablet (`md`, `768px+`) | Side-by-side (`md:flex-row`), left-aligned text (`md:text-left md:mb-0`) | `md:w-60 md:h-60` | Visible |
| Desktop (`lg` / `xl`) | Side-by-side (`max-w-4xl`) | `lg:w-72 lg:h-72` / `xl:w-80 xl:h-80` | Visible |
