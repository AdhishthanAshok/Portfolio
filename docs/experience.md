# Experience Section

**Route:** `/experience`  
**Page Component:** `src/pages/Experience.jsx`  
**Data Module:** `src/Constants/Experience.js`  
**Child Components:**
- `src/components/Experience/CompanyLogo.jsx`
- `src/components/Experience/ExperienceCard.jsx`

---

## 1. Data Flow & Constants (`src/Constants/Experience.js`)

`Experience.jsx` imports three data exports from `src/Constants/Experience.js`:
1. `companyLogos` (array): Rendered in the top logo showcase strip.
2. `currentExperience` (object): Rendered under the **Current Role** divider.
3. `previousExperiences` (array): Mapped under the **Previous Roles** divider.

`src/Constants/Experience.js` also exports `gradientText(text)`, a template helper returning an HTML `<span>` string with Tailwind gradient classes, which is **unused** in any component.

### Data Schema & Unused Fields
Each experience object contains:
- `companyName` (`string`)
- `logoSrc` (`string`, external image URL)
- `certificateUrl` (`string`, Google Drive link — **present in data but not rendered** in `ExperienceCard.jsx`)
- `workDetails` (`string[]`, HTML fragments using `<p class="mt-2 text-left">` and `<b>` emphasis tags)
- `isImageLeft` (`boolean`, overridden by `Experience.jsx` when passing props)
- `companyUrl` (`string`)

---

## 2. Page Layout (`src/pages/Experience.jsx`)

- **Container:** `min-h-screen bg-zinc-50 dark:bg-slate-950 px-4 py-20 relative overflow-hidden transition-colors duration-500`.
- **Ambient Blobs:** Two `w-80 h-80 blur-[100px] pointer-events-none` circles (`purple-500/10` top-right, `indigo-500/10` bottom-left).
- **Heading (`max-w-6xl mx-auto relative z-10 text-center mb-16`):**
  - `<h2>` (`text-5xl font-extrabold`): `"Professional "` + 2-stop gradient `"Experience"`, followed by `h-1.5 w-24 bg-indigo-500` underline bar.
- **Company Logos Strip:**
  - `flex flex-wrap justify-center items-center gap-12 mb-20 opacity-70 hover:opacity-100`.
  - Wraps each `<CompanyLogo />` in a `grayscale hover:grayscale-0 hover:scale-110 transition-all duration-300` container.
- **Section Dividers:** Horizontal `h-px flex-1 bg-slate-200 dark:bg-slate-800` rules flanking uppercase tracked headings (`"Current Role"` in indigo; `"Previous Roles"` in `text-slate-400`).
- **Card Orientation Logic:**
  - `currentExperience` is rendered with `isImageLeft={false}` (logo on left, text on right on desktop — note `md:flex-row` puts logo first).
  - `previousExperiences.map` passes `isImageLeft={index % 2 !== 0}`, alternating sides when multiple previous roles exist (currently 1 item at index `0`, so `isImageLeft={false}`).

---

## 3. Roles & Achievements Content

### Current Role: RavenCast Labs
- **Company URL:** `https://ravencast.io/`
- **Role Badge:** `"Software Engineer"` (hardcoded inside `ExperienceCard.jsx`, not driven by data props; dates are not stored in `Experience.js` and appear only on the `AboutMe` page as `Oct 2025 - Present`).
- **Certificate URL (in data only):** `https://drive.google.com/file/d/1AzefJF28qkz_1KIPbH7TnOX0TD4fKcVW/view` (contents/access **undocumented**).
- **Achievements (`workDetails`):**
  1. Architected an **LLM-powered Telegram agent** using Python, OpenAI tool calling, and real-time APIs to process **500+ daily** conversational queries for Solana token, wallet, and market analytics.
  2. Engineered high-frequency **AWS S3-based data pipelines** to ingest Betfair live exchange order-book data in Parquet format, training **LightGBM models** that reduced short-horizon tick and price prediction error by **14%**.
  3. Prepared **real-time Python data pipelines** combining live GPS/KML telemetry with 10-level order-book data to analyze liquidity and trading volume across **1,700+ high-frequency observations**.
  4. Deployed **TradeVision AI**, a bulk chart-processing analytics system integrated with **Google Cloud Storage and Telegram**, cutting manual report generation time by **80%**.

### Previous Role: TecoreLabs Pvt Ltd
- **Company URL:** `https://www.linkedin.com/company/tecorelabs` (note: `companyLogos` entry for TecoreLabs links to `https://tecorelabs.com/`).
- **Role Badge:** `"Software Engineer"` (dates appear only on `AboutMe` as `Apr 2025 - Sep 2025`).
- **Certificate URL (in data only):** `https://drive.google.com/file/d/1ADElB0-4SXZEJ-wzsWama3pH5m63Manw/view` (contents/access **undocumented**).
- **Achievements (`workDetails`):**
  1. Designed a **microservices-based AI analytics platform** with **Python/Node.js services** for multi-source data ingestion and natural-language querying, reducing query turnaround time by **90%** across **20+ enterprise datasets**.
  2. Developed **compliance automation tools** using Node.js and Python to ingest organizational evidence, map against regulatory frameworks, and auto-generate evaluation reports for **5 supporting microservices**.
  3. Implemented **enterprise security and communication modules**, including **role-based access control (RBAC)** across **10+ application modules** and integrated Twilio SMS/Email services via RESTful APIs.

---

## 4. Child Components

### `CompanyLogo` (`src/components/Experience/CompanyLogo.jsx`)
- **Props:** `{ href, src, alt, customClass }` (JSDoc documented).
- Renders an external `<a>` (`target="_blank" rel="noopener noreferrer"`) wrapping an `<img>` with `h-auto hover:scale-110 transition-transform duration-200 ${customClass}` (`w-32 md:w-36`).

### `ExperienceCard` (`src/components/Experience/ExperienceCard.jsx`)
- **Props:** `{ companyName, logoSrc, workDetails, isImageLeft = false, companyUrl }`.
- **Styling & Interactions:**
  - Outer card: `max-w-5xl mx-auto my-8 md:my-16 px-4 group` with glassmorphic surface (`rounded-2xl md:rounded-3xl bg-white/70 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 backdrop-blur-xl shadow-lg`).
  - Logo box: `p-6 md:p-8 rounded-xl bg-slate-50 dark:bg-slate-900/50`; logo starts `grayscale` and transitions to color (`group-hover:grayscale-0`) on card hover.
  - Role pill: Hardcoded `"Software Engineer"` (`rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400`).
  - Bullet list: Each entry in `workDetails` renders a `▹` marker alongside `<div dangerouslySetInnerHTML={{ __html: detail }} />`.

---

## 5. Responsive Behavior

- **Mobile (`< md`, `< 768px`):** `ExperienceCard` stacks vertically (`flex-col`), logo container caps at `max-w-[200px]`, padding is `p-5`, text is `text-sm`, and company title is `text-xl`.
- **Tablet & Desktop (`md+`, `>= 768px`):** Switches to `md:flex-row` (or `md:flex-row-reverse` when `isImageLeft` is `true`), `md:w-1/3` logo column (`md:max-w-none`) + `md:w-2/3` text column, `md:p-10`, `md:text-3xl` heading, and `md:text-lg` details.
