import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { MapPin, Phone, Mail, Loader2, Check } from "lucide-react";

const Popup = ({ message, onClose }) => (
  <div className="fixed inset-0 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm z-50 p-4">
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-xl text-center max-w-sm w-full">
      <p className="text-slate-800 dark:text-slate-200 text-sm sm:text-base leading-relaxed">
        {message}
      </p>
      <button
        type="button"
        onClick={onClose}
        className="mt-5 px-4 py-2 text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white rounded-lg transition-colors duration-150 ease-out"
      >
        Close
      </button>
    </div>
  </div>
);

const InputField = ({
  name,
  label,
  placeholder,
  type = "text",
  icon,
  required,
}) => (
  <div>
    <label
      htmlFor={name}
      className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
    >
      {label}
    </label>
    <div className="relative">
      {icon && (
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          {icon}
        </div>
      )}
      <input
        type={type}
        name={name}
        id={name}
        placeholder={placeholder}
        required={required}
        className={`w-full px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors duration-150 ease-out ${
          icon ? "pl-10" : ""
        }`}
      />
    </div>
  </div>
);

const LocationItem = ({ label, url, icon }) => (
  <a
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-150 ease-out"
  >
    {icon}
    <span>{label}</span>
  </a>
);

const ContactMe = () => {
  const form = useRef();
  const [popupMessage, setPopupMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [resetText, setResetText] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    emailjs
      .sendForm(
        import.meta.env.VITE_REACT_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_REACT_APP_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_REACT_APP_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setPopupMessage("Message sent successfully!");
        setIsSent(true);
        setResetText(false);

        setTimeout(() => {
          setIsSent(false);
          setResetText(true);
        }, 5000);
      })
      .catch((error) => {
        setPopupMessage(`Failed to send message: ${error.text}`);
      })
      .finally(() => {
        setIsSending(false);
      });
  };

  const closePopup = () => setPopupMessage("");

  const phoneNumber = "9068287133";
  const whatsappMessage =
    "Hello, I came across your portfolio and I would like to discuss potential opportunities.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const socialLinks = [
    {
      href: "https://github.com/AdhishthanAshok",
      icon: "https://img.icons8.com/color/48/github--v1.png",
      alt: "GitHub",
    },
    {
      href: "https://www.linkedin.com/in/adhishthanashok/",
      icon: "https://img.icons8.com/color/48/linkedin.png",
      alt: "LinkedIn",
    },
    {
      href: "https://leetcode.com/u/adhishthanashok/",
      icon: "https://img.icons8.com/external-tal-revivo-shadow-tal-revivo/24/external-level-up-your-coding-skills-and-quickly-land-a-job-logo-shadow-tal-revivo.png",
      alt: "LeetCode",
    },
    {
      href: whatsappUrl,
      icon: "https://img.icons8.com/color/48/whatsapp--v1.png",
      alt: "WhatsApp",
    },
  ];

  return (
    <div className="min-h-screen px-4 sm:px-6 py-14 sm:py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-200 ease-out">
      {popupMessage && <Popup message={popupMessage} onClose={closePopup} />}

      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Get in <span className="text-indigo-600 dark:text-indigo-400">Touch</span>
          </h1>
          <div className="h-1 w-20 bg-indigo-600 dark:bg-indigo-500 mx-auto rounded-full mt-4" />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            Social <span className="text-indigo-600 dark:text-indigo-400">Links</span>
          </h2>
          <div className="flex items-center gap-4">
            {socialLinks.map(({ href, icon, alt }) => (
              <a
                key={alt}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={alt}
                className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500/40 dark:hover:border-indigo-500/40 transition-colors duration-150 ease-out"
              >
                <img
                  src={icon}
                  alt={alt}
                  width="28"
                  height="28"
                  className="transition-transform duration-150 ease-out hover:scale-110"
                />
              </a>
            ))}
          </div>
        </div>

        <section>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm p-6 sm:p-10 transition-colors duration-150 ease-out">
            <div className="flex flex-wrap justify-center gap-6 sm:gap-10 pb-8 mb-8 border-b border-slate-200 dark:border-slate-800">
              <LocationItem
                label="India"
                url="https://maps.google.com/?q=India"
                icon={<MapPin className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />}
              />
              <LocationItem
                label="Noida, 201301"
                url="https://maps.google.com/?q=Sector 22, Noida, 201301"
                icon={<MapPin className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />}
              />
              <LocationItem
                label="+91 9068287133"
                url="https://wa.me/919068287133"
                icon={<Phone className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />}
              />
            </div>

            <form ref={form} onSubmit={sendEmail} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <InputField
                  name="user_name"
                  label="First Name"
                  placeholder="First name"
                  required
                />
                <InputField
                  name="user_lastname"
                  label="Last Name"
                  placeholder="Last name"
                  required
                />
              </div>

              <InputField
                name="user_email"
                label="Your Email"
                placeholder="you@example.com"
                type="email"
                required
                icon={<Mail className="w-4 h-4 text-slate-400" />}
              />

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  required
                  placeholder="Tell me about the role, project, or opportunity..."
                  className="w-full p-3 rounded-lg bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors duration-150 ease-out leading-relaxed"
                />
              </div>

              <div className="pt-2 text-center">
                <button
                  type="submit"
                  disabled={isSending}
                  className={`inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-lg transition-colors duration-150 ease-out ${
                    isSent
                      ? "bg-emerald-600 text-white"
                      : isSending
                      ? "bg-indigo-400 text-white cursor-not-allowed"
                      : "bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white shadow-sm"
                  }`}
                >
                  {isSending && <Loader2 className="w-4 h-4 animate-spin" />}
                  {isSent && <Check className="w-4 h-4" />}
                  <span>
                    {isSending
                      ? "Sending..."
                      : isSent
                      ? "Sent"
                      : resetText
                      ? "Send Again"
                      : "Send Message"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ContactMe;
