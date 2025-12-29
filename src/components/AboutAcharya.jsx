import React from "react";
import { useNavigate } from "react-router-dom";
import acharyaImg from "../assets/hero/hero003.webp";

const AboutAcharya = () => {
  const navigate = useNavigate();

  return (
    <section className="w-full py-16 bg-gradient-to-r from-blue-50 via-white to-blue-100">
      <div className="max-w-7xl mx-auto px-6 md:px-16">

        {/* TOP HEADING */}
        <div className="text-center max-w-4xl mx-auto space-y-6 ">
          <h1 className="text-3xl md:text-4xl font-bold leading-tight">
            <span className="text-black">Why should you become a </span>
            <span className="text-blue-600">Teacher at Brahma Yogapeeth Yoga?</span>
          </h1>

          <p className="text-gray-600 text-lg leading-relaxed">
            At Brahma Yogapeeth Yoga, we share the knowledge just as it was passed
            down to us: pure, rooted in the scriptures, with devotion and respect.
            Studying with Acharya Shiv and his team allows you to immerse yourself
            in an authentic tradition.
          </p>

          <p className="text-gray-600 text-lg leading-relaxed">
            Living the experience in a spiritual environment will connect you not
            only with technique, but with the true purpose of yoga:
            <span className="font-semibold text-gray-900">
              {" "}self-knowledge, inner harmony, and service to others.
            </span>
            {" "}Our trainings are transformative—both personally and professionally.
          </p>
        </div>

        {/* NAME */}
        <h3 className="text-center text-3xl font-semibold mt-16">
         
          <span className="text-orange-600">Acharya Shiv Kumar</span>
        </h3>

        {/* IMAGE + CONTENT */}
        <div className="mt-16 grid md:grid-cols-2 gap-8 items-center">

          {/* IMAGE — soft gradient border */}
          <div className="flex justify-center md:justify-start">
            <div className="relative p-[6px] rounded-2xl bg-gradient-to-br from-blue-200 via-white to-blue-300 max-w-md">
              <div className="rounded-2xl overflow-hidden bg-white">
                <img
                  src={acharyaImg}
                  alt="Acharya Shiv Kumar"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* TEXT */}
          <div className="space-y-6">
            <p className="text-gray-600 text-lg leading-relaxed text-justify">
              My name is Shiva, and I come from India, the sacred 
              land where yoga was born and nurtured for thousands of years. 
              My journey into yoga began as a deep inner calling — a search for balance, peace, 
              and truth. Over time, that search has transformed into a way of living, teaching, 
              and sharing yoga with others from all walks of life.
            </p>

            <p className="text-gray-600 text-lg leading-relaxed text-justify">
              I have completed both my Bachelor’s and Master’s degrees in Yogic Science from the University of Patanjali and 
              Uttarakhand Sanskrit University, two of the most respected institutions in India for yogic education. My academic 
              journey gave me a strong foundation in yogic philosophy, anatomy, pranayama, meditation, and spiritual 
              disciplines.
            </p>

           

            <button
              onClick={() => navigate("/about-acharya")}
              className="bg-blue-600 text-white px-6 py-3 rounded-md font-medium hover:bg-blue-700 transition"
            >
              Meet Acharya Shiv →
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutAcharya;
