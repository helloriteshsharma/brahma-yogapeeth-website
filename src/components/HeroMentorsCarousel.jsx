import React, {
  useState,
  useEffect,
  useMemo,
  useRef,
  memo,
  useCallback,
} from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import MentorCard from "./MentorCard";
import { mentors } from "../data/mentors";

const CARD_WIDTH = 340;
const GAP = 24;
const AUTO_ROTATE_INTERVAL = 4000;

const HeroMentorsCarousel = ({ darkMode }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);

  const intervalRef = useRef(null);

  /* ================= RESPONSIVE ================= */
  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setCardsPerView(1);
      else if (window.innerWidth < 1024) setCardsPerView(2);
      else setCardsPerView(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  /* ================= AUTO SLIDE ================= */
  useEffect(() => {
    if (mentors.length <= cardsPerView) return;

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) =>
        prev >= mentors.length - cardsPerView ? 0 : prev + 1
      );
    }, AUTO_ROTATE_INTERVAL);

    return () => clearInterval(intervalRef.current);
  }, [cardsPerView]);

  /* ================= NAV ================= */
  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? mentors.length - cardsPerView : prev - 1
    );
  }, [cardsPerView]);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) =>
      prev >= mentors.length - cardsPerView ? 0 : prev + 1
    );
  }, [cardsPerView]);

  /* ================= CALCULATIONS ================= */
  const visibleWidth =
    cardsPerView * CARD_WIDTH + (cardsPerView - 1) * GAP;

  const translateX = currentIndex * (CARD_WIDTH + GAP);

  /* ================= CARDS ================= */
  const cards = useMemo(
    () =>
      mentors.map((mentor) => (
        <div
          key={mentor.id}
          style={{ width: CARD_WIDTH }}
          className="flex-shrink-0"
        >
          <MentorCard mentor={mentor} darkMode={darkMode} />
        </div>
      )),
    [darkMode]
  );

  if (!mentors.length) return null;

  return (
    <section
      className={`relative overflow-hidden py-20 transition-colors duration-500
        ${
          darkMode
            ? "bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700"
            : "bg-gradient-to-r from-blue-50 via-white to-blue-100"
        }`}
    >
      {/* Decorative blobs */}
      <div
        className={`absolute top-0 -left-20 w-72 h-72 rounded-full blur-3xl animate-pulse-slow
          ${darkMode ? "bg-purple-500/30" : "bg-purple-200/30"}`}
      />
      <div
        className={`absolute bottom-0 -right-24 w-96 h-96 rounded-full blur-3xl animate-pulse-slow
          ${darkMode ? "bg-pink-500/20" : "bg-pink-200/20"}`}
      />

      {/* CONTAINER */}
      <div className="relative max-w-7xl mx-auto px-6 md:px-16 z-10">
        {/* TITLE */}
        <h2 className="text-center font-bold mb-12 text-[clamp(1.6rem,3vw,2.5rem)]">
          Our{" "}
          <span className={darkMode ? "text-blue-400" : "text-blue-600"}>
            Mentors
          </span>
        </h2>

        {/* CAROUSEL */}
        <div className="relative flex justify-center items-center">
          {/* LEFT */}
          <button
            onClick={prevSlide}
            className={`hidden sm:flex absolute left-0 md:-left-10 top-1/2 -translate-y-1/2
              p-3 rounded-full shadow-md z-20
              ${darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"}`}
          >
            <FaChevronLeft />
          </button>

          {/* VIEWPORT */}
          <div
            className="overflow-hidden"
            style={{ width: visibleWidth }}
          >
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${translateX}px)`,
                gap: GAP,
              }}
            >
              {cards}
            </div>
          </div>

          {/* RIGHT */}
          <button
            onClick={nextSlide}
            className={`hidden sm:flex absolute right-0 md:-right-10 top-1/2 -translate-y-1/2
              p-3 rounded-full shadow-md z-20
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
