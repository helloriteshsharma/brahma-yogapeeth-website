import React, { useEffect, useRef, useState } from "react";
import banner001 from "../assets/about/brahma/banner001.webp";
import image001 from "../assets/about/brahma/image001.webp";
import image002 from "../assets/about/brahma/image002.webp";
import image003 from "../assets/about/brahma/image003.webp";
import image004 from "../assets/about/brahma/image004.webp";
import image005 from "../assets/about/brahma/image005.webp";
import image006 from "../assets/about/brahma/image006.webp";

const AboutSections = () => {
  const textRef1 = useRef(null);
  const textRef2 = useRef(null);

  const [imageHeight1, setImageHeight1] = useState(0);
  const [imageHeight2, setImageHeight2] = useState(0);

  useEffect(() => {
    const updateHeights = () => {
      if (textRef1.current) {
        setImageHeight1(textRef1.current.offsetHeight * 0.8);
      }
      if (textRef2.current) {
        setImageHeight2(textRef2.current.offsetHeight * 0.8);
      }
    };

    updateHeights();
    window.addEventListener("resize", updateHeights);
    return () => window.removeEventListener("resize", updateHeights);
  }, []);

  return (
    <section className="w-full bg-gradient-to-r from-blue-50 via-white to-blue-100 text-gray-900">

      {/* ================= HERO ================= */}
      <div className="relative h-screen w-full">
        <img
          src={banner001}
          alt="Yoga Retreat"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Welcome to Brahma Yogapeeth
          </h1>
          <p className="mt-2 text-xl md:text-2xl font-semibold text-blue-200">
            Yoga & Retreats in Rishikesh
          </p>
        </div>
      </div>

      {/* ================= INTRO ================= */}
      <div className="w-full py-20">
        <div className="text-center max-w-4xl mx-auto space-y-6 px-6">
          <h1 className="text-3xl md:text-4xl font-bold leading-tight">
            <span className="text-black">Welcome to </span>
            <span className="text-blue-600">Brahma Yogapeeth Yoga & Retreat</span>
          </h1>

          <p className="text-gray-600 text-lg leading-relaxed">
            At Brahma Yogapeeth Yoga, we share the knowledge just as it was passed
            down to us — pure, rooted in ancient scriptures, practiced with
            devotion and respect. Learning here allows you to experience yoga in
            its most authentic and traditional form.
          </p>

          <p className="text-gray-600 text-lg leading-relaxed">
            Living and studying in a spiritual environment connects you not only
            with physical techniques, but with the true purpose of yoga:
            <span className="font-semibold text-gray-900">
              {" "}self-knowledge, inner harmony, and service to others.
            </span>{" "}
            Our retreats are deeply transformative — both personally and
            professionally.
          </p>

          <p className="text-gray-600 text-lg leading-relaxed">
            Join us in Rishikesh, the world’s yoga capital, and embark on a
            life-changing journey that nurtures the mind, body, and spirit
            under the guidance of experienced yoga masters.
          </p>
        </div>
      </div>

      {/* ================= SECTIONS 1-6 ================= */}
      {[  
        {
          title: ["Our ", "Mission"],
          image: image001,
          text: (
            <>
              <p>
                At Brahmya Yogapeeth, our business goal is to offer authentic,
                traditional yoga education rooted in the ancient yogic lineage of
                India, while making it accessible and meaningful for a global
                audience.
              </p>
              <p>
                We exist to guide sincere students toward the true essence of yoga —
                beyond physical postures — through disciplined practice,
                self-awareness, and inner transformation.
              </p>
            </>
          ),
        },
        {
          title: ["Preserving Authentic ", "Yoga Traditions"],
          image: image002,
          text: (
            <>
              <p>
                In today’s modern world, yoga is often simplified and commercialized.
                Our goal is to preserve the purity of classical yoga teachings and
                share them in their original form, without dilution or compromise.
              </p>
              <p>
                Every program at Brahmya Yogapeeth is grounded in the timeless wisdom
                of traditional yogic scriptures and the guru–shishya lineage that has
                been passed down for generations.
              </p>
            </>
          ),
        },
        {
          title: ["Offering Complete ", "Yogic Education"],
          image: image003,
          text: (
            <>
              <p>
                Our goal is to provide more than just physical training. We offer a complete yogic education that integrates:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Asana, pranayama, meditation, and yogic philosophy.</li>
                <li>Physical strength, mental clarity, and emotional balance.</li>
                <li>Awareness, discipline, and conscious living.</li>
                <li>Students are guided to understand yoga as a way of life, not merely a workout.</li>
              </ul>
            </>
          ),
        },
        {
          title: ["Creating a ", "Supportive Learning Environment"],
          image: image004,
          text: (
            <>
              <p>
                We aim to create a safe, respectful, and supportive environment where international students feel comfortable, guided, and inspired throughout their journey.
              </p>
              <p>Our focus is on:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Experienced and English-speaking teachers.</li>
                <li>Beginner-friendly yet traditional instruction.</li>
                <li>Small group learning and personal attention.</li>
                <li>Cultural sensitivity and ethical teaching practices.</li>
              </ul>
            </>
          ),
        },
        {
          title: ["Sharing India’s ", "Yogic Culture with the World"],
          image: image005,
          text: (
            <>
              <p>One of our core goals is to introduce students to the deeper cultural and spiritual roots of yoga in India.</p>
              <p>Through our programs, students experience:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Traditional yogic lifestyle and discipline.</li>
                <li>Sacred rituals, mantras, and meditative practices.</li>
                <li>A deeper connection with India’s spiritual heritage.</li>
              </ul>
            </>
          ),
        },
        {
          title: ["Building a  ", "Trusted Global Yoga School"],
          image: image006,
          text: (
            <>
              <p>Our long-term goal is to establish Brahmya Yogapeeth as a trusted international yoga school, known for authenticity, integrity, and high-quality traditional yoga education.</p>
              <p>We aim to build a global community of practitioners who carry the values of yoga — awareness, balance, and compassion — into their daily lives and teaching.</p>
            </>
          ),
        },
      ].map((section, index) => (
        <div key={index} className="max-w-7xl mx-auto px-6 md:px-16 pt-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              <span className="text-black">{section.title[0]}</span>
              <span className="text-blue-600">{section.title[1]}</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* IMAGE FIRST ON MOBILE */}
            <div className={`w-full rounded-xl overflow-hidden shadow-lg order-1 md:order-${index % 2 === 0 ? "1" : "2"}`}>
              <img
                src={section.image}
                alt={section.title.join(" ")}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105 aspect-[6/4]"
              />
            </div>

            {/* TEXT */}
            <div className={`space-y-6 text-lg leading-relaxed text-gray-600 text-justify order-2 md:order-${index % 2 === 0 ? "2" : "1"}`}>
              {section.text}
            </div>
          </div>
        </div>
      ))}

      {/* ================= QUOTE ================= */}
      <div className="max-w-3xl mx-auto px-6 md:px-16 py-24 text-center">
        <p className="text-xl md:text-2xl font-bold italic font-playfair text-orange-500">
          “Yoga is the journey of the self, through the self, to the self.”
        </p>
      </div>
    </section>
  );
};

export default AboutSections;
