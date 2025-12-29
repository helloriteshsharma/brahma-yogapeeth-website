import React, { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import MentorCard from "./MentorCard";
import { mentors } from "../data/mentors"; // your mentor data

const CARD_WIDTH = 340; // same width as course card
const GAP = 24;
const VISIBLE_CARDS = 3;

const HeroMentorsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  const AUTO_ROTATE_INTERVAL = 4000;

  useEffect(() => {
    if (mentors.length <= VISIBLE_CARDS) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) =>
        prev >= mentors.length - VISIBLE_CARDS ? 0 : prev + 1
      );
    }, AUTO_ROTATE_INTERVAL);

    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? mentors.length - VISIBLE_CARDS : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev >= mentors.length - VISIBLE_CARDS ? 0 : prev + 1
    );
  };

  if (!mentors.length) return null;

  return (
    <section className="w-full py-16 bg-gradient-to-r from-blue-50 via-white to-blue-100">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
          Our <span className="text-orange-500">Mentors</span>
        </h2>

        <div className="relative flex justify-center items-center">
          {/* Left Arrow */}
          <button
            onClick={prevSlide}
            className="absolute -left-10 top-1/2 -translate-y-1/2
                       bg-white p-3 rounded-full
                       shadow-md hover:shadow-lg transition z-20"
          >
            <FaChevronLeft />
          </button>

          {/* Carousel Viewport */}
          <div
            className="overflow-hidden px-6 py-4"
            style={{
              width: CARD_WIDTH * VISIBLE_CARDS + GAP * (VISIBLE_CARDS - 1) + 48,
            }}
          >
            <div
              className="flex items-stretch transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * (CARD_WIDTH + GAP)}px)`,
              }}
            >
              {mentors.map((mentor) => (
                <div
                  key={mentor.id}
                  className="flex-shrink-0"
                  style={{ width: CARD_WIDTH, marginRight: GAP }}
                >
                  <div className="h-full rounded-2xl bg-white overflow-hidden shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:ring-1 hover:ring-orange-200/60">
                    <MentorCard mentor={mentor} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Arrow */}
          <button
            onClick={nextSlide}
            className="absolute -right-10 top-1/2 -translate-y-1/2
                       bg-white p-3 rounded-full
                       shadow-md hover:shadow-lg transition z-20"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroMentorsCarousel;
