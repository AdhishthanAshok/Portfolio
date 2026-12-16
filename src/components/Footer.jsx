const Footer = () => {
  const phoneNumber = "9068287133";
  const message =
    "Hello, I came across your portfolio and I would like to discuss potential opportunities.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  const socialLinks = [
    {
      href: "https://github.com/AdhishthanAshok",
      src: "https://img.icons8.com/color/48/github--v1.png",
      alt: "GitHub",
      size: 28,
    },
    {
      href: "https://www.linkedin.com/in/adhishthanashok/",
      src: "https://img.icons8.com/color/48/linkedin.png",
      alt: "LinkedIn",
      size: 28,
    },
    {
      href: "https://leetcode.com/u/adhishthanashok/",
      src: "https://img.icons8.com/external-tal-revivo-shadow-tal-revivo/24/external-level-up-your-coding-skills-and-quickly-land-a-job-logo-shadow-tal-revivo.png",
      alt: "LeetCode",
      size: 24,
    },
    {
      href: whatsappUrl,
      src: "https://img.icons8.com/color/48/whatsapp--v1.png",
      alt: "WhatsApp",
      size: 28,
    },
  ];

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 transition-colors duration-200 ease-out">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col md:flex-row gap-5 justify-between items-center text-center md:text-right">
        <div className="flex flex-row gap-4 justify-center items-center">
          {socialLinks.map(({ href, src, alt, size }) => (
            <a
              key={alt}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={alt}
              className="p-1.5 rounded-lg hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors duration-150 ease-out"
            >
              <img
                width={size}
                height={size}
                src={src}
                alt={alt}
                className="transition-transform duration-150 ease-out hover:scale-110"
              />
            </a>
          ))}
        </div>

        <p className="text-slate-600 dark:text-slate-400 text-xs font-medium">
          Built by Adhishthan Ashok
        </p>
      </div>
    </footer>
  );
};

export default Footer;
