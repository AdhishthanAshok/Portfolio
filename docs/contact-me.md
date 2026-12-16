# Contact Me Section

**Route:** `/contact-me`  
**Page Component:** `src/pages/ContactMe.jsx`

---

## 1. Layout & Subcomponents (`src/pages/ContactMe.jsx`)

`ContactMe` wraps its content in `px-4 md:px-6 bg-gray-100 dark:bg-gray-900` and defines four local helper components in the same file:
- `Popup({ message, onClose })` — Fixed full-screen modal (`fixed inset-0 bg-black bg-opacity-50 z-50`) displaying submission feedback and a `"Close"` button. (Note: `Popup` uses light-only `bg-white` / `text-gray-800` styling.)
- `InputField({ name, label, placeholder, type = "text", icon, required })` — Uncontrolled `<input>` with optional left-aligned icon (`pl-10` when `icon` is passed).
- `LocationItem({ label, url, icon })` — External `<a>` (`target="_blank" rel="noopener noreferrer"`) with `hover:underline` and optional leading icon.
- `Spinner()` — Inline SVG spinner with Tailwind `animate-spin`.

---

## 2. Social Links & Contact Information

### Social Links Row (`flex flex-wrap justify-center gap-6 mb-10`)
- Heading: `"Social Links :"` (`text-2xl md:text-3xl font-bold`, `.animated-gradient-text`).
- Four `35×35` `icons8.com` icon links (`hover:scale-125 transition-transform duration-200`):
  1. **GitHub:** `https://github.com/AdhishthanAshok`
  2. **LinkedIn:** `https://www.linkedin.com/in/adhishthanashok/`
  3. **LeetCode:** `https://leetcode.com/u/adhishthanashok/`
  4. **WhatsApp:** `https://wa.me/9068287133?text=...` (URL-encoded message: `"Hello, I came across your portfolio and I would like to discuss potential opportunities."`)

### Contact Info Bar (`flex flex-wrap justify-center gap-10 mb-10`)
Rendered inside the main card (`bg-white dark:bg-gray-800 bg-opacity-90 backdrop-blur-md rounded-lg shadow-lg p-8 md:p-12`) using `<LocationItem />`:
1. **Country:** `"India"` (`MapPin` icon) -> `https://maps.google.com/?q=India`
2. **City:** `"Noida, 201301"` (`MapPin` icon) -> `https://maps.google.com/?q=Sector 22, Noida, 201301`
3. **Phone / WhatsApp:** `"+91 9068287133"` (`Phone` icon) -> `https://wa.me/919068287133`

---

## 3. Contact Form & EmailJS Integration

### Form Structure (`ref={form}`, `onSubmit={sendEmail}`, `max-w-3xl mx-auto space-y-6`)
Uses uncontrolled DOM inputs read directly by `emailjs.sendForm`:

| Input `name` | Label | Type | `required` | Placeholder |
| :--- | :--- | :--- | :--- | :--- |
| `user_name` | `First Name` | `text` | Yes | `"Eren"` |
| `user_lastname` | `Last Name` | `text` | Yes | `"D. Luffy"` |
| `user_email` | `Your Email` | `email` | Yes | `"you_know_who@say_my_name.com"` (with envelope SVG icon) |
| `message` | `Your Message` | `textarea` (`rows="4"`) | No | `"Totem spinning or not, your thoughts are real. Write them down...."` |

### EmailJS Configuration
`sendEmail` calls:
```js
emailjs.sendForm(
  import.meta.env.VITE_REACT_APP_EMAILJS_SERVICE_ID,
  import.meta.env.VITE_REACT_APP_EMAILJS_TEMPLATE_ID,
  form.current,
  import.meta.env.VITE_REACT_APP_EMAILJS_PUBLIC_KEY
)
```
- All three environment variable names are defined in `.env`.
- The EmailJS service provider configuration, template layout, recipient email address, and rate limits live externally in the EmailJS dashboard and are **undocumented** in the codebase.

### Submission State Machine & Observed Behavior
Local states:
- `popupMessage` (`""`) — Controls visibility of `<Popup />`.
- `isSending` (`false`) — Disables submit button and shows `<Spinner />` + `"Sending..."` when `true`.
- `isSent` (`false`) — Turns submit button green (`bg-green-500`) with `"Sent ✓"`.
- `resetText` (`false`) — Changes idle button label from `"Send"` to `"Send Again!"` after a prior send completes its 5-second cooldown.

**Exact Flow in `sendEmail`:**
1. Calls `e.preventDefault()` (does **not** call `setIsSending(true)` before invoking `emailjs.sendForm`, so `isSending` remains `false` during requests in the current code).
2. On success (`.then`): Sets `popupMessage` to `"Message sent successfully!"`, `isSent = true`, `resetText = false`, and schedules a `5000ms` timeout that resets `isSent = false` and sets `resetText = true`. Note that form input values are not cleared (`form.current.reset()` is not called).
3. On failure (`.catch`): Sets `popupMessage` to `` `Failed to send message: ${error.text}` ``.
4. On completion (`.finally`): Calls `setIsSending(false)`.

---

## 4. Responsive Behavior

- **Page Padding & Card:** `px-4 md:px-6`, card padding `p-8 md:p-12`.
- **Social Links & Location Row:** `flex-wrap justify-center` wraps items gracefully on narrow viewports.
- **Name Fields:** Stacked single-column on mobile (`< md`), 2-column side-by-side (`grid md:grid-cols-2 gap-6`) from `md` (`768px`) upward.
