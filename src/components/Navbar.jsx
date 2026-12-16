import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import header_logo from "../assets/new_logo.png";
import Theme from "../theme/Theme.jsx";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/experience", label: "Experience" },
  { to: "/skills", label: "Skills" },
  { to: "/projects", label: "Projects" },
  { to: "/about-me", label: "About Me" },
  { to: "/contact-me", label: "Contact Me" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/90 backdrop-blur-md transition-colors duration-200 ease-out">
      <div className="max-w-6xl flex flex-wrap items-center justify-between mx-auto px-4 sm:px-6 py-4">
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center space-x-3"
        >
          <img
            src={header_logo}
            className="h-12 w-auto"
            alt="Adhishthan Logo"
          />
        </Link>

        <div className="flex items-center gap-3 md:order-2">
          <Theme />
          <button
            type="button"
            onClick={toggleMenu}
            className="inline-flex items-center justify-center w-10 h-10 text-slate-600 dark:text-slate-300 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 md:hidden hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-150 ease-out"
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <div
          className={`${
            isMenuOpen ? "block" : "hidden"
          } w-full md:block md:w-auto md:order-1 mt-4 md:mt-0`}
          id="navbar-cta"
        >
          <ul className="flex flex-col md:flex-row md:items-center gap-1 md:gap-2 p-2 md:p-0 rounded-xl md:rounded-none bg-white md:bg-transparent dark:bg-slate-900 md:dark:bg-transparent border border-slate-200 dark:border-slate-800 md:border-0">
            {navItems.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ease-out ${
                      isActive
                        ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60"
                        : "text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/70"
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
