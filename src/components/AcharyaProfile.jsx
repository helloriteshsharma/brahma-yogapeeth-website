import React from "react";
import shiva001 from "../assets/about/archarya/shiva001.webp";
import shiva003 from "../assets/about/archarya/shiva003.webp";
import shiva002 from "../assets/about/archarya/shiva002.webp";

const AcharyaProfile = () => {
  return (
    <section className="w-full bg-gradient-to-r from-blue-50 via-white to-blue-100 pt-22">

      {/* HERO */}
      <div className="relative h-screen w-full">
        <img
          src={shiva001}
          alt="Acharya Shiva Ji"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Acharya Shiva Ji
          </h1>
          <p className="mt-2 text-xl md:text-2xl font-semibold text-blue-200">
            Founder · Brahma Yogapeeth
          </p>
        </div>
      </div>

      {/* Namaste */}
      <div className="text-center relative z-10 pt-12">
        <h2 className="text-4xl md:text-5xl font-bold italic font-playfair text-yellow-500">
            Namaste!
        </h2>
      </div>

      {/* SECTION 1 */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-24 grid grid-cols-1 md:grid-cols-[40%_1fr] gap-12 items-start">
        {/* IMAGE FIRST ON MOBILE */}
        <div className="relative w-full aspect-[7/8] group rounded-xl overflow-hidden shadow-lg order-1 md:order-1">
          <img
            src={shiva002}
            alt="Acharya Shiva Ji"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
          />
        </div>

        {/* TEXT */}
        <div className="space-y-6 leading-relaxed self-center order-2 md:order-2 text-justify">
          <p className="text-gray-600 text-lg">
            My name is Shiva, and I come from India, the sacred land where yoga was
            born and nurtured for thousands of years. My journey into yoga began
            as a deep inner calling — a search for balance, peace, and truth.
            Over time, that search has transformed into a way of living,
            teaching, and sharing yoga with others from all walks of life.
          </p>

          <p className="text-gray-600 text-lg">
            I have completed both my Bachelor’s and Master’s degrees in Yogic
            Science from the University of Patanjali and Uttarakhand Sanskrit
            University, two of the most respected institutions in India for yogic
            education. My academic journey gave me a strong foundation in yogic
            philosophy, anatomy, pranayama, meditation, and spiritual
            disciplines.
          </p>

          <p className="text-gray-600 text-lg">
            Beyond formal education, I was blessed to learn from traditional and
            ancient teachers — masters who carry the true essence of yoga passed
            down through generations. From them, I learned not just the
            techniques, but the heart of yoga — discipline, devotion, awareness,
            and compassion.
          </p>
        </div>
      </div>

      {/* SECTION 2 */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-24 grid grid-cols-1 md:grid-cols-[1fr_40%] gap-12 items-start">
        {/* IMAGE FIRST ON MOBILE */}
        <div className="relative w-full aspect-[7/8] group rounded-xl overflow-hidden order-1 md:order-2">
          <img
            src={shiva003}
            alt="Acharya Shiva Ji"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
          />
        </div>

        {/* TEXT */}
        <div className="space-y-6 leading-relaxed self-center order-2 md:order-1 text-justify">
          <p className="text-gray-600 text-lg">
            I specialize in Ashtanga Vinyasa Yoga, Alignment, and Adjustment
            techniques, guiding my students to connect body, mind, and breath in
            harmony. My classes focus not only on physical strength and
            flexibility but also on cultivating mindfulness and inner
            stillness.
          </p>

          <p className="text-gray-600 text-lg">
            Through my teachings, I aim to help practitioners experience yoga as
            a journey of transformation — from the outer body to the inner
            consciousness. I believe that yoga is not just a practice, but a
            sacred path toward self realization and harmony with life.
          </p>

          <p className="text-gray-600 text-lg">
            Each day, I continue to learn, share, and grow — with gratitude for
            my teachers, my students, and the timeless wisdom of yoga.
          </p>
        </div>
      </div>

      {/* Quote */}
      <div className="max-w-3xl mx-auto px-6 md:px-16 pb-24 text-center">
        <p className="text-1xl md:text-2xl font-bold italic font-playfair text-orange-500">
          “Yoga is not about touching your toes; it is about what you learn on the way down.”
        </p>
      </div>
    </section>
  );
};

export default AcharyaProfile;
