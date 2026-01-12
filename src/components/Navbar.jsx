import React, { useState, useEffect, useMemo, useRef, memo } from "react";
import { NavLink } from "react-router-dom";
import lightImage from "../assets/logo01.png";
import darkImage from "../assets/logo02.png";
import lightModeIcon from "../assets/light-mode.png"; // Add your light PNG
import darkModeIcon from "../assets/dark-mode.png";   // Add your dark PNG

const Navbar = ({ darkMode, setDarkMode }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const ticking = useRef(false);

  /* ================= SCROLL EFFECT ================= */
  useEffect(() => {
    const onScroll = () => {
      if (!ticking.current) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 40);
          ticking.current = false;
        });
        ticking.current = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ================= LINK STYLES ================= */
  const linkBase = useMemo(
    () =>
      "relative font-medium transition-colors duration-300 " +
      "after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 " +
      "after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full",
    []
  );

  const activeLink = useMemo(
    () => "text-indigo-500 after:w-full font-semibold",
    []
  );

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 backdrop-blur-xl transition-all duration-300
        ${darkMode
          ? "bg-gradient-to-r from-gray-900/80 via-gray-800/80 to-gray-700/80"
          : "bg-gradient-to-r from-blue-50/80 via-white/80 to-blue-100/80"
        } h-16 shadow-md`}
    >
      <div className="max-w-7xl mx-auto h-full px-6 md:px-16 flex items-center justify-between">
        {/* ================= LOGO ================= */}
        <NavLink to="/" className="flex items-center shrink-0">
          <img
            src={darkMode ? darkImage : lightImage}
            alt="Brahma Yogapeeth"
            className="h-10 md:h-12 w-auto object-contain transition-all duration-500"
          />
        </NavLink>

        {/* ================= DESKTOP MENU ================= */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 text-[1rem]">
          <NavLink to="/" className={({ isActive }) => (isActive ? activeLink : linkBase)}>Home</NavLink>

          <div className="relative group">
            <button className={linkBase}>About</button>
            <div
              className={`absolute top-full left-0 mt-3 w-56 rounded-xl overflow-hidden
                shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible
                transition-all duration-300
                ${darkMode ? "bg-gray-800" : "bg-white"}`}
            >
              {[
                { to: "/about", label: "Brahma Yogapeeth" },
                { to: "/about-acharya", label: "Acharya Shiva Ji" },
                { to: "/about/mentors", label: "Our Mentors" },
              ].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className="block px-4 py-2 text-sm hover:bg-indigo-100 dark:hover:bg-gray-700"
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>

          <NavLink to="/classes" className={({ isActive }) => (isActive ? activeLink : linkBase)}>Courses</NavLink>
          <NavLink to="/gallery" className={({ isActive }) => (isActive ? activeLink : linkBase)}>Gallery</NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? activeLink : linkBase)}>Contact</NavLink>

          {/* ================= PNG DARK/LIGHT TOGGLE ================= */}
         {/* ================= PNG DARK/LIGHT TOGGLE WITH BORDER ================= */}
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`ml-4 p-2 rounded-md border-2 transition-transform duration-500 hover:scale-110
                    ${darkMode ? "border-indigo-400 bg-gray-800 text-gray-200" : "border-orange-400 bg-white text-gray-900"}`}
                >
                  <img
                    src={darkMode ? darkModeIcon : lightModeIcon}
                    alt={darkMode ? "Dark Mode" : "Light Mode"}
                    className="h-6 w-6 object-contain transition-all duration-500"
                  />
                </button>

        </div>

        {/* ================= MOBILE TOGGLE ================= */}
        <button className="md:hidden text-3xl" onClick={() => setMenuOpen((p) => !p)}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* ================= MOBILE MENU ================= */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500
          ${menuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"}
          ${darkMode
            ? "bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700"
            : "bg-gradient-to-r from-blue-50 via-white to-blue-100"
          }`}
      >
        <div className="flex flex-col px-6 py-4 space-y-2">
          {["/", "/classes", "/gallery", "/contact"].map((path, i) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setMenuOpen(false)}
              className="px-4 py-2 rounded-md hover:bg-indigo-100 dark:hover:bg-gray-700"
            >
              {["Home", "Courses", "Gallery", "Contact"][i]}
            </NavLink>
          ))}

          {/* MOBILE ABOUT */}
          <button
            onClick={() => setAboutOpen((p) => !p)}
            className="flex justify-between px-4 py-2 rounded-md hover:bg-indigo-100 dark:hover:bg-gray-700"
          >
            About
            <span className={`transition-transform ${aboutOpen ? "rotate-180" : ""}`}>▼</span>
          </button>

          <div
            className={`overflow-hidden transition-all duration-300
              ${aboutOpen ? "max-h-40" : "max-h-0"}`}
          >
            {[
              { to: "/about", label: "Brahma Yogapeeth" },
              { to: "/about-acharya", label: "Acharya Shiva Ji" },
              { to: "/about/mentors", label: "Our Mentors" },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="block px-8 py-1 text-sm hover:bg-indigo-50 dark:hover:bg-gray-700"
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default memo(Navbar);
