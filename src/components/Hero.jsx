import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import hero001 from "../assets/hero/hero001.webp";

const Hero = () => {
  const navigate = useNavigate();
  const leftRef = useRef(null);
  const [leftHeight, setLeftHeight] = useState(0);

  // Measure left column height for desktop
  useEffect(() => {
    const setHeight = () => {
      if (leftRef.current) setLeftHeight(leftRef.current.offsetHeight);
    };

    setHeight();
    window.addEventListener("resize", setHeight);
    return () => window.removeEventListener("resize", setHeight);
  }, []);

  return (
    <section className="w-full min-h-screen pt-20 bg-gradient-to-r from-blue-50 via-white to-blue-100 flex justify-center">
      <div className="max-w-7xl w-full px-6 md:px-16 py-20 grid md:grid-cols-2 gap-12 items-start">

        {/* LEFT COLUMN */}
        <div className="space-y-6 flex flex-col justify-start" ref={leftRef}>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Best Yoga Retreats in Rishikesh
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold text-blue-600 leading-snug mt-2">
            Transform Your Life with Traditional Yoga Retreat in Rishikesh
          </h2>

          <p className="text-gray-600 text-lg max-w-lg">
            Embrace a journey of self-discovery, serenity & spiritual growth in the Himalayas along sacred Ganges river, guided by the best yoga teachers of India.
          </p>

          <div className="flex gap-4 pt-4 flex-wrap">
            <button
              onClick={() => navigate("/classes")}
              className="bg-blue-600 text-white px-6 py-3 rounded-md font-medium hover:bg-blue-700 transition"
            >
              Explore Courses →
            </button>

            <button
              onClick={() => navigate("/contact")}
              className="border border-gray-300 px-6 py-3 rounded-md font-medium text-gray-700 hover:bg-gray-100 transition"
            >
              Contact Us
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN - Image (hidden on mobile) */}
        <div className="hidden md:flex justify-center md:justify-end items-start md:items-stretch w-full">
          <div
            className="relative w-full md:w-[360px] overflow-hidden transition-transform duration-500 hover:scale-105 group"
            style={{ height: leftHeight }}
          >
            <img
              src={hero001}
              alt="Yoga Retreat"
              className="w-full h-full object-cover rounded-2xl shadow-lg"
            />

            {/* Diagonal overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-80 transition-all duration-500
              group-hover:from-black/50 group-hover:to-transparent group-hover:translate-x-2 group-hover:-translate-y-2 z-10"></div>

            {/* Shadow */}
            <div className="absolute inset-0 pointer-events-none shadow-2xl rounded-2xl transition-all duration-500
              group-hover:translate-x-2 group-hover:-translate-y-2"></div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
