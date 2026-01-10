import React from "react";
import { Routes, Route } from "react-router-dom";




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
  return (
   
      <div className="relative min-h-screen flex flex-col">
        {/* Scroll to top on route change */}
        <ScrollToTop />

        {/* Navbar */}
        <Navbar />

        {/* Main Content */}
        <main className="flex-1">
          <Routes>
            {/* Home */}
            <Route path="/" element={<Home />} />

            {/* About & Mentors */}
            <Route path="/about" element={<About />} />
            <Route path="/about/mentors" element={<Mentors />} />
            <Route path="/about/mentors/:id" element={<MentorDetails />} />
            <Route path="/about-acharya" element={<AboutAcharyaPage />} />

            {/* Courses */}
            <Route path="/classes" element={<Classes />} />
            <Route path="/courseDetails" element={<CourseDetails />} />
            <Route path="/enroll" element={<EnrollPage />} />

            {/* Blog & Gallery */}
            <Route path="/blog" element={<Blog />} />
            <Route path="/gallery" element={<Gallery />} />

            {/* Contact */}
            <Route path="/contact" element={<Contact />} />

            {/* <Route path="/paypal-payment" element={<PayPalPayment />} /> */}

            {/* 404 Page */}
            <Route
              path="*"
              element={
                <div className="text-center mt-20 text-2xl font-semibold text-red-600">
                  404 - Page Not Found
                </div>
              }
            />
          </Routes>

          {/* Social Floating Buttons (WhatsApp & Instagram) */}
          <SocialFloating />
        </main>

        {/* Footer */}
        <Footer />
      </div>
 
  );
}

export default App;
