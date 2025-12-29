import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClass =
    "relative hover:text-blue-600 transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-blue-600 after:transition-all after:duration-300";
  const activeClass = "text-blue-600 font-semibold after:w-full";

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 backdrop-blur-md transition-all duration-500
        ${
          scrolled
            ? "bg-gradient-to-r from-blue-300 via-white to-blue-200 h-14 shadow-xl"
            : "bg-gradient-to-r from-blue-200 via-white to-blue-100 h-16 shadow-md"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-16 flex justify-between items-center h-full">
        {/* LOGO */}
        <NavLink to="/" className="flex items-center">
          <img
            src={logo}
            alt="Brahma Yogapeeth Logo"
            className={`transition-all duration-500 object-contain
              ${scrolled ? "h-10 md:h-11" : "h-12 md:h-14"}
            `}
          />
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 text-gray-800 text-lg font-medium items-center">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? activeClass : linkClass)}
          >
            Home
          </NavLink>

          {/* ABOUT DROPDOWN */}
          <div className="relative group">
            <button className={linkClass}>About</button>
            <div
              className="absolute top-full left-0 mt-2 w-56 bg-white rounded-md shadow-lg
              opacity-0 group-hover:opacity-100 invisible group-hover:visible
              transition-all duration-300 z-50"
            >
              <NavLink
                to="/about"
                className="block px-4 py-2 hover:bg-blue-100"
              >
                Brahma Yogapeeth
              </NavLink>
              <NavLink
                to="/about-acharya"
                className="block px-4 py-2 hover:bg-blue-100"
              >
                Acharya Shiva Ji
              </NavLink>
              <NavLink
                to="/about/mentors"
                className="block px-4 py-2 hover:bg-blue-100"
              >
                Our Mentors
              </NavLink>
            </div>
          </div>

          <NavLink
            to="/classes"
            className={({ isActive }) => (isActive ? activeClass : linkClass)}
          >
            Courses
          </NavLink>

          <NavLink
            to="/gallery"
            className={({ isActive }) => (isActive ? activeClass : linkClass)}
          >
            Gallery
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) => (isActive ? activeClass : linkClass)}
          >
            Contact
          </NavLink>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-gray-900 text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden bg-gradient-to-r from-blue-200 via-white to-blue-100
          backdrop-blur-md px-6 py-4 space-y-4 text-lg font-medium shadow-inner"
        >
          <NavLink
            to="/"
            onClick={() => setMenuOpen(false)}
            className="block px-4 py-2"
          >
            Home
          </NavLink>

          {/* Mobile About */}
          <div className="flex flex-col">
            <button
              className="w-full flex justify-between items-center px-4 py-2 text-left"
              onClick={() => setAboutOpen(!aboutOpen)}
            >
              About
              <span
                className={`transition-transform duration-300 ${
                  aboutOpen ? "rotate-180" : "rotate-0"
                }`}
              >
                ▼
              </span>
            </button>

            <div
              className={`flex flex-col space-y-2 overflow-hidden transition-[max-height] duration-300
                ${aboutOpen ? "max-h-40" : "max-h-0"}`}
            >
              <NavLink
                to="/about"
                className="block px-4 py-1"
                onClick={() => setMenuOpen(false)}
              >
                Brahma Yogapeeth
              </NavLink>

              <NavLink
                to="/about-acharya"
                className="block px-4 py-1"
                onClick={() => setMenuOpen(false)}
              >
                Acharya Shiva Ji
              </NavLink>

              <NavLink
                to="/about/mentors"
                className="block px-4 py-1"
                onClick={() => setMenuOpen(false)}
              >
                Our Mentors
              </NavLink>
            </div>
          </div>

          <NavLink
            to="/classes"
            onClick={() => setMenuOpen(false)}
            className="block px-4 py-2"
          >
            Courses
          </NavLink>
          <NavLink
            to="/gallery"
            onClick={() => setMenuOpen(false)}
            className="block px-4 py-2"
          >
            Gallery
          </NavLink>
          <NavLink
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="block px-4 py-2"
          >
            Contact
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
