import React, { useState, useEffect, useMemo, useRef, memo, useCallback } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import MentorCard from "./MentorCard";
import { mentors } from "../data/mentors";

const GAP = 24;
const AUTO_ROTATE_INTERVAL = 4000;

// Define responsive card sizes
const CARD_SIZES = {
  mobile: { width: 220, height: 320 },
  tablet: { width: 280, height: 400 },
  desktop: { width: 340, height: 480 },
};

const HeroMentorsCarousel = ({ darkMode }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [cardWidth, setCardWidth] = useState(CARD_SIZES.desktop.width);
  const [cardHeight, setCardHeight] = useState(CARD_SIZES.desktop.height);

  const intervalRef = useRef(null);

  // Responsive cards per view and sizes
  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setCardsPerView(1);
        setCardWidth(CARD_SIZES.mobile.width);
        setCardHeight(CARD_SIZES.mobile.height);
      } else if (width < 1024) {
        setCardsPerView(2);
        setCardWidth(CARD_SIZES.tablet.width);
        setCardHeight(CARD_SIZES.tablet.height);
      } else {
        setCardsPerView(3);
        setCardWidth(CARD_SIZES.desktop.width);
        setCardHeight(CARD_SIZES.desktop.height);
      }
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Auto-rotate
  useEffect(() => {
    if (mentors.length <= cardsPerView) return;

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) =>
        prev >= mentors.length - cardsPerView ? 0 : prev + 1
      );
    }, AUTO_ROTATE_INTERVAL);

    return () => clearInterval(intervalRef.current);
  }, [mentors.length, cardsPerView]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? mentors.length - cardsPerView : prev - 1
    );
  }, [mentors.length, cardsPerView]);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) =>
      prev >= mentors.length - cardsPerView ? 0 : prev + 1
    );
  }, [mentors.length, cardsPerView]);

  const translateX = currentIndex * (cardWidth + GAP);

  const cards = useMemo(
    () =>
      mentors.map((mentor) => (
        <div
          key={mentor.id}
          style={{ width: cardWidth, height: cardHeight }}
          className="flex-shrink-0"
        >
          <MentorCard mentor={mentor} darkMode={darkMode} />
        </div>
      )),
    [mentors, darkMode, cardWidth, cardHeight]
  );

  if (!mentors.length) return null;

  const visibleWidth = cardsPerView * cardWidth + (cardsPerView - 1) * GAP;

  return (
    <section
      className={`relative overflow-hidden py-16 md:py-20 transition-colors duration-500 ${
        darkMode
          ? "bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700"
          : "bg-gradient-to-r from-blue-50 via-white to-blue-100"
      }`}
    >
      <div className="relative max-w-7xl mx-auto px-4 md:px-16 z-10">
        <h2 className="text-center font-bold mb-12 text-[clamp(1.4rem,3vw,2.5rem)]">
          Our{" "}
          <span className={darkMode ? "text-blue-400" : "text-blue-600"}>
            Mentors
          </span>
        </h2>

        <div className="relative flex justify-center items-center">
          {/* Left arrow */}
          <button
            onClick={prevSlide}
            className={`hidden sm:flex absolute left-0 md:-left-10 top-1/2 -translate-y-1/2
              p-3 rounded-full shadow-md transition z-20
              ${darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"}`}
          >
            <FaChevronLeft />
          </button>

          {/* Carousel container */}
          <div className="overflow-hidden" style={{ width: visibleWidth }}>
            <div
              className="flex transition-transform duration-700 ease-in-out py-8 md:py-12"
              style={{ transform: `translateX(-${translateX}px)`, gap: GAP }}
            >
              {cards}
            </div>
          </div>

          {/* Right arrow */}
          <button
            onClick={nextSlide}
            className={`hidden sm:flex absolute right-0 translate-x-10 z-10 p-3 rounded-full
              ${darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"}`}
          >
            <FaChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default memo(HeroMentorsCarousel);
