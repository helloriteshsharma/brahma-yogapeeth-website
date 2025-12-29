import React from "react";
import { useNavigate } from "react-router-dom";
import aboutImage from "../assets/hero/hero002.webp";

const HomeAboutSection = () => {
  const navigate = useNavigate();

  return (
    <section className="w-full bg-gradient-to-r from-blue-50 via-white to-blue-100 text-gray-900 py-20">

      {/* ================= INTRO (ACHARYA STYLE) ================= */}
      <div className="text-center max-w-4xl mx-auto space-y-6 px-6">
        <h1 className="text-3xl md:text-4xl font-bold leading-tight">
          <span className="text-black">Welcome to </span>
          <span className="text-blue-600">Brahma Yogapeeth Yoga & Retreat</span>
        </h1>

        <p className="text-gray-600 text-lg leading-relaxed">
          Your gateway to ancient yogic practices through Yoga Retreats in Rishikesh, India. 
          Experience a transformative journey that nurtures the mind, body, and spirit.
        </p>

        <p className="text-gray-600 text-lg leading-relaxed">
          Immerse yourself in the rich tradition of yoga as you deepen your practice, learn the art of teaching, and connect with like-minded souls on the path to inner harmony and well-being.
        </p>
      </div>

      {/* ================= IMAGE + TEXT ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 mt-20 grid md:grid-cols-2 gap-12 items-center">

        {/* IMAGE */}
        <div className="w-full aspect-[6/4] rounded-xl overflow-hidden shadow-lg">
          <img
            src={aboutImage}
            alt="Brahma Yogapeeth Yoga Retreat"
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>

        {/* TEXT */}
        <div className="space-y-6 text-lg leading-relaxed text-gray-600 text-justify">
          <p>
            Welcome to Brahma Yogapeeth Yoga & Retreat — your gateway to the ancient yogic practices through Yoga Retreats in Rishikesh, nestled in the serene surroundings of the world’s yoga capital. 
          </p>
          <p>
            Join us on a transformative journey to uplift the mind, body, and spirit under the guidance of experienced Yoga masters.
          </p>
          <p>
            Our retreats offer authentic learning experiences, blending tradition with practical guidance, suitable for both beginners and advanced practitioners.
          </p>

          <button
            onClick={() => navigate("/about")}
            className="bg-blue-600 text-white px-6 py-3 rounded-md font-medium hover:bg-blue-700 transition shadow-lg"
          >
            Read More →
          </button>
        </div>

      </div>
    </section>
  );
};

export default HomeAboutSection;
