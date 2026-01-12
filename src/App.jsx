import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import SocialFloating from "./components/SocialFloating";

// Pages
import Home from "./pages/Home";
import About from "./pages/AboutPage";
import Mentors from "./pages/MentorsPage";
import MentorDetails from "./pages/MentorDetails";
import AboutAcharyaPage from "./pages/AboutAcharyaPage";
import Classes from "./pages/CoursePage";
import Blog from "./pages/BlogPage";
import Gallery from "./pages/GalleryPage";
import Contact from "./pages/ContactPage";
import EnrollPage from "./pages/EnrollPage";
import CourseDetails from "./components/CourseDetails";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Initialize dark mode from system preference
  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDarkMode(prefersDark);
    if (prefersDark) document.documentElement.classList.add("dark");
  }, []);

  // Update document class whenever darkMode changes
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className={`${darkMode ? "bg-gray-900 text-gray-100" : "bg-white text-gray-900"} transition-colors duration-500`}>
      {/* Scroll to top on route change */}
      <ScrollToTop />

      {/* Navbar with dark mode control */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Main Content */}
      <main className="">
        <Routes>
          {/* Home */}
          <Route path="/" element={<Home darkMode={darkMode} />} />

          {/* About & Mentors */}
          <Route path="/about" element={<About darkMode={darkMode} />} />
          <Route path="/about/mentors" element={<Mentors darkMode={darkMode} />} />
          <Route path="/about/mentors/:id" element={<MentorDetails darkMode={darkMode} />} />
          <Route path="/about-acharya" element={<AboutAcharyaPage darkMode={darkMode} />} />

           {/* Courses */}
               
          {/* Courses */}
          <Route path="/classes" element={<Classes darkMode={darkMode} />} />
          <Route path="/courseDetails" element={<CourseDetails darkMode={darkMode} />} />
        

          <Route path="/enroll" element={<EnrollPage darkMode={darkMode} />} />

          {/* Blog & Gallery */}
          <Route path="/blog" element={<Blog darkMode={darkMode} />} />
          <Route path="/gallery" element={<Gallery darkMode={darkMode} />} />

          {/* Contact */}
          <Route path="/contact" element={<Contact darkMode={darkMode} />} />

          {/* 404 Page */}
          <Route
            path="*"
            element={
              <div className="text-center mt-20 text-2xl font-semibold text-red-600 dark:text-red-400">
                404 - Page Not Found
              </div>
            }
          />
        </Routes>

        {/* Social Floating Buttons (WhatsApp & Instagram) */}
        <SocialFloating darkMode={darkMode} />
      </main>

      {/* Footer */}
      <Footer darkMode={darkMode} />
    </div>
  );
}

export default App;
