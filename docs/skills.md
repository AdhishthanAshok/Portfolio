# Skills Section

**Route:** `/skills`  
**Page Component:** `src/pages/TechStack.jsx`  
**Category Components (`src/components/Skills/`):**
- `Programming.jsx`
- `Backend.jsx`
- `Frontend.jsx`
- `Database.jsx`
- `Tools.jsx`
- `CourseWork.jsx`

---

## 1. Page Structure & Render Order (`src/pages/TechStack.jsx`)

`TechStack` renders inside `h-auto flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 transition-colors duration-300`:

1. **Page Title (`<h1>`):** `"Tech Stack"` (`text-4xl font-bold`, 3-stop animated gradient text via `.animated-gradient-text`).
2. **Six Category Sections** rendered sequentially:
   1. `<Programming />` — `"Programming Skills:"`
   2. `<Backend />` — `"Backend & Cloud Technologies:"`
   3. `<Frontend />` — `"Frontend Technologies:"`
   4. `<Database />` — `"Databases:"`
   5. `<Tools />` — `"Tools:"`
   6. `<CourseWork />` — `"Course Work:"`
3. **Closing Note Banner:**
   - Centered container (`max-w-3xl w-full mt-10 px-4`) with blue gradient card (`bg-gradient-to-r from-blue-200 via-blue-100 to-blue-200 dark:from-blue-900 dark:via-blue-800 dark:to-blue-900 rounded-xl p-6 shadow-lg border border-green-300 dark:border-green-700`).
   - Heading: `"📌 Note"`; Body: `"Not just limited to these skills — I'm always learning, exploring, and pushing boundaries to grow as a developer."`

---

## 2. Skill Inventory by Category

All skill items are hardcoded inline inside each category component (no shared array or mapping component).

| Category Component | Heading | Items Displayed |
| :--- | :--- | :--- |
| `Programming.jsx` | `Programming Skills:` | Python, JavaScript, TypeScript, C/C++, SQL (5 items) |
| `Backend.jsx` | `Backend & Cloud Technologies:` | FastAPI, Node.js, REST APIs, Microservices, Async Programming, AWS, Amazon S3, EC2, GCP (9 items) |
| `Frontend.jsx` | `Frontend Technologies:` | React.js, Next.js, Redux, Tailwind CSS, Material UI, Bootstrap, Figma (7 items) |
| `Database.jsx` | `Databases:` | PostgreSQL, MySQL, MongoDB, Firebase, Sequelize (5 items) |
| `Tools.jsx` | `Tools:` | Git, GitHub, Postman, ChatGPT, Jira, Confluence, Figma, WIX, Vercel, Excel (10 items) |
| `CourseWork.jsx` | `Course Work:` | Data Structures & Algorithms, Database Management Systems, Object Oriented Programming, Operating System, Computer Networks (5 items) |

*Note:* `Figma` appears in both `Frontend.jsx` and `Tools.jsx`.

---

## 3. Visual Presentation & Tooltip Mechanics

- **Section Container:** Every category uses `w-full max-w-4xl px-4 md:px-8` and an italic `text-2xl font-bold text-left py-8 text-gray-900 dark:text-white` heading.
- **Icon Styling:**
  - Images are sized `h-auto w-16 rounded-lg hover:scale-110` (except `Vercel` in `Tools.jsx`, which uses `h-16 w-20`).
  - Icons with transparent dark lines (e.g., all items in `Backend.jsx` except Node.js, plus DSA in `CourseWork.jsx`) add `bg-white p-1` so they remain legible in dark mode.
  - External icon hosts used: `img.icons8.com` (majority; note JavaScript uses `http://`), `cdn.jsdelivr.net/gh/devicons/devicon` (FastAPI), `icon.icepanel.io` (Sequelize), `logowik.com` (Vercel), `encrypted-tbn0.gstatic.com` (DSA), `blogger.googleusercontent.com` (DBMS, `http://`), and `static.vecteezy.com` (OOP, Computer Networks).
- **Hover Tooltip Pattern:**
  - Each skill sits inside `<div className="relative group">` with a sibling `<div role="tooltip" className="tooltip-content">` containing the label and `<div className="tooltip-arrow"></div>`.
  - Visibility is driven purely by CSS in `src/Styles/Home.css` (`.group:hover .tooltip-content` sets `visibility: visible; opacity: 1`), **not** via Flowbite JS. Note that `src/Styles/Home.css` is imported by `Footer.jsx` and `Home.jsx`, so global styling availability relies on `Footer.jsx` being mounted in `App.jsx`.
  - **Duplicate DOM IDs Note:** Several items share identical `id` and `data-tooltip-target` values (e.g., `tooltip-tools-4` on ChatGPT/Jira/Confluence in `Tools.jsx`, `tooltip-coursework-1` on DSA/DBMS in `CourseWork.jsx`, and `tooltip-tools-3` in both `Frontend.jsx` and `Tools.jsx`). Because hover uses CSS `.group:hover`, tooltips still display accurately, though the HTML `id` attributes are non-unique.

---

## 4. Responsive Behavior

- **Mobile (`< md`, `< 768px`):** 3-column icon grid (`grid-cols-3 gap-10 pb-10`).
- **Tablet & Desktop (`md+`, `>= 768px`):** 6-column icon grid (`md:grid-cols-6 pb-10`) with `md:gap-20` in `Programming`, `Frontend`, `Database`, `Tools`, and `CourseWork`, and `md:gap-16` in `Backend`.
