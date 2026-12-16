# About Me Section

**Route:** `/about-me`  
**Page Component:** `src/pages/AboutMe.jsx`  
**Card Component:** `src/components/AboutmeCard.jsx`

---

## 1. Layout & Presentation

`AboutMe` presents a chronological career and education timeline titled **My Journey** inside a full-height container (`min-h-screen py-20 px-4 relative overflow-hidden bg-zinc-50 dark:bg-slate-950 transition-colors duration-500`).

- **Ambient Background Glows:** Two decorative blurred circles (`blur-[120px]`, `w-96 h-96`, `bg-indigo-500/5 dark:bg-indigo-600/10` at top-left-quarter and `bg-purple-500/5 dark:bg-purple-600/10` at bottom-right-quarter).
- **Header (`max-w-6xl mx-auto relative z-10 text-center mb-20`):**
  - `<h2>` (`text-5xl font-extrabold`): `"My "` + gradient `"Journey"` (`from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400`).
  - Centered indigo underline bar (`h-1.5 w-24 bg-indigo-500 mx-auto rounded-full shadow-sm`).
- **Central Timeline Spine:**
  - Vertically spans the timeline container (`absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-transparent via-slate-800 dark:via-indigo-500/50 to-transparent`).
- **Milestone List:** Maps over the local `milestones` array inside `space-y-4`, passing `{...item}` to `<AboutmeCard key={index} />`.

---

## 2. Personal Information & Milestones Data

Defined directly in `src/pages/AboutMe.jsx` as `milestones` (8 entries in chronological order):

| # | Date | Title | Description Summary | Icon (`lucide-react`) | `position` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `2016` | `Introduced to HTML` | Started exploring web building blocks | `Code` | `"left"` |
| 2 | `2018` | `First Program: Train Reservation` | Functional reservation form in pure HTML & CSS | `Terminal` | `"right"` |
| 3 | `2019 - 2021` | `Academic Excellence` | 10th & 12th at Modern Public School (CBSE), >92% aggregate | `GraduationCap` | `"left"` |
| 4 | `2021 - 2025` | `B.Tech at JSSATE Noida` | B.Tech in Information Technology, Honors, 8.4 CGPA | `Rocket` | `"right"` |
| 5 | `2022 - Present` | `DSA Mastery & Problem Solving` | C++ & DSA, 800+ problems solved, 1719 LeetCode rating | `Code` | `"left"` |
| 6 | `2025` | `IEEE Xplore Publication` | Published `'Decentralized File Sharing using Blockchain'` at IEEE OTCON 4.0 | `Award` | `"right"` |
| 7 | `Apr 2025 - Sep 2025` | `Software Engineer @ TecoreLabs` | Microservices AI analytics platform & compliance automation (Node.js, Python) | `Briefcase` | `"left"` |
| 8 | `Oct 2025 - Present` | `Software Engineer @ RavenCast Labs` | LLM-powered agents & high-frequency AWS S3 market analytics pipelines | `Briefcase` | `"right"` |

---

## 3. `AboutmeCard` Component (`src/components/AboutmeCard.jsx`)

- **Props:** `{ title, date, description, position, icon: Icon }`.
- **Center Timeline Node:**
  - `w-10 h-10 rounded-full` centered horizontally (`left-1/2 -translate-x-1/2`), `border-2 border-indigo-500`, `bg-white dark:bg-slate-900`, `dark:shadow-[0_0_15px_rgba(99,102,241,0.5)]`.
  - Scales up (`group-hover:scale-110`) on card hover and renders `<Icon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />`.
- **Card Styling:**
  - Glassmorphic card (`p-6 rounded-2xl bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 backdrop-blur-md hover:border-indigo-500/50 group-hover:bg-white dark:group-hover:bg-white/10`).
  - **Date Badge:** Uppercase pill (`px-3 py-1 mb-3 text-xs font-bold tracking-wider uppercase rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300`).
  - **Title & Description:** `text-xl font-bold` heading and `text-sm leading-relaxed` description.

---

## 4. Responsive Behavior

- **Mobile (`< sm`, `< 640px`):**
  - Card container takes `w-full` and forces `text-left` even for `"left"` items (`${isLeft ? "sm:text-right text-left" : "text-left"}`).
  - Because the central spine (`left-1/2`) and `w-10 h-10` icon node remain centered at `50%`, the icon node overlaps the top-center edge of full-width mobile cards.
- **Tablet & Desktop (`sm+`, `>= 640px`):**
  - Card container narrows to `sm:w-[45%]`, leaving a `10%` central gutter for the timeline spine and icon node.
  - Items with `position === "left"` align left (`justify-start`) with `sm:text-right`; items with `position === "right"` align right (`justify-end`) with `text-left`.
