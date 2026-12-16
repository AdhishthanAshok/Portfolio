# Projects Section

**Route:** `/projects`  
**Page Component:** `src/pages/Projects.jsx`  
**Card Component:** `src/components/ProjectCard.jsx`

---

## 1. Page Structure (`src/pages/Projects.jsx`)

- **Container:** `min-h-screen bg-gradient-to-r transition-colors duration-300 bg-gray-100 dark:bg-gray-900`.
- **Page Heading (`<h2>`):** `"ProJectS"` (`text-4xl font-bold pb-8 text-center`), styled with `.animated-gradient-text` (`from-indigo-500 via-purple-500 to-pink-500`).
- **Sub-header & Learning Callout (`mx-10 dark:text-gray-50`):**
  - **Currently Learning:** `"Machine Learning Specialization - DeepLearning.AI & Stanford Online"` with an external `"Link"` to `https://www.coursera.org/specializations/machine-learning-introduction`.
  - **Projects Intro:** `"Previously made projects"` (`<h1>`) paired with animated arrow `src/assets/down_arrow.gif` (`width={20} height={20}`).
- **Cards Grid:** `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-10 justify-items-center`.

---

## 2. Project Inventory

Projects are passed as individual JSX `<ProjectCard />` elements in `src/pages/Projects.jsx`.

### Active Projects (6 Rendered)

| Image (`public/`) | Title | Technologies (`skills` prop) | `live_link` | `code_link` |
| :--- | :--- | :--- | :--- | :--- |
| `/PROJ8.png` | `AdaptiveLearn: A short-video based adaptive learning platform` | `Python, FastAPI, LLMs, PostgreSQL, Next.js, React` | `/` (links back to portfolio Home route) | `https://github.com/AdhishthanAshok/AdaptiveLearn` |
| `/PROJ7.png` | `Textract- Precision text extraction through OCR & ICR` | `Python, OpenCV, Tesseract OCR, PyTorch (ICR), FastAPI/Flask, React, TailwindCSS` | `https://textract-ui.vercel.app/` | `https://github.com/AdhishthanAshok/TextractUI` |
| `/PROJ6.png` | `Decentralized File Sharing System (Review Paper - IEEE Xplore)` | `Ether.js, Hardhat, Solidity, IPFS, React.js, TailwindCSS, Node.js, Express.js, Pinata` | `https://ieeexplore.ieee.org/document/11070915` | `https://github.com/AdhishthanAshok/Blockchain_Based_Secure_File_Sharing_System` |
| `/PROJ5.png` | `Vroom : Calling and Meeting App` | `Next.js, TypeScript, Shadcn/ui, TailwindCSS, Clerk, Stream` | `https://vroom-calling.vercel.app/` | `https://github.com/AdhishthanAshok/Vroom-Call` |
| `/PROJ3.png` | `Text-Editor` | `HTML, CSS, JavaScript and Api Integration` | `https://text-editor-gilt.vercel.app/` | `https://github.com/AdhishthanAshok/Projects/tree/main/HTML-CSS%20JavaScript%20Projects/Text%20Editor` |
| `/PROJ4.png` | `Live Language Translator` | `HTML, CSS, JavaScript` | `https://languagetranslator-o1a33l5rj-adhishthan-ashoks-projects.vercel.app/` | `https://github.com/AdhishthanAshok/Projects/tree/main/HTML-CSS%20JavaScript%20Projects/Live_Language_Translation` |

### Commented-Out Projects (2 Preserved in JSX Comments)
1. **Glam-Gait: Shoe Site** (`/PROJ1.png`) — MERN Stack, JavaScript, TailwindCSS, Toastify, Postman; includes a JSX `skills` fragment linking to an Admin Panel (`https://glamgait-admin.vercel.app`), live site (`https://glamgait-shopping.vercel.app/`), and repo (`https://github.com/AdhishthanAshok/GlamGait_Ecommerce`).
2. **Chitra-Khoj** (`/PROJ2.png`) — ReactJs, TailwindCSS, HTML, JavaScript, Api Integration, Postman; live site (`https://image-search-app-delta-beige.vercel.app/`) and repo (`https://github.com/AdhishthanAshok/Projects/tree/main/React%20Projects/Image%20Search%20App`).

---

## 3. `ProjectCard` Component (`src/components/ProjectCard.jsx`)

- **Props:** `{ img, title, skills, live_link, code_link }`.
- **Layout & Styling:**
  - Card container: `max-w-sm bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700`.
  - Thumbnail: `<img src={img} alt="" className="object-fill h-48 w-96 rounded-lg" />`.
  - Body (`p-5`):
    - `<h5>` title (`text-2xl font-bold tracking-tight text-gray-900 dark:text-white`).
    - `<p>` tech stack (`Made with : {skills}`). Accepts either a `string` or a JSX `ReactNode`.
  - Footer links (`flex justify-between`):
    - **Live Demo:** Conditionally rendered only when `live_link` is truthy. Styled as an inverted pill button (`bg-gray-800 text-white dark:bg-gray-100 dark:text-black rounded-lg hover:scale-105`) with an inline SVG arrow, `target="_blank"`.
    - **Go to Code:** Always rendered (`hover:underline text-gray-800 dark:text-white`) with an inline SVG arrow, `target="_blank"`.

---

## 4. Responsive Behavior

- **Mobile (`< md`, `< 768px`):** 1-column centered grid (`grid-cols-1 justify-items-center`).
- **Tablet (`md`, `768px–1023px`):** 2-column centered grid (`md:grid-cols-2`).
- **Desktop (`lg+`, `>= 1024px`):** 3-column centered grid (`lg:grid-cols-3`) with `gap-8 p-10`.
