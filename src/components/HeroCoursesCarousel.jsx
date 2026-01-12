import React, { useState, useEffect, useCallback, useMemo, useRef, memo } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import CourseCard from "./CourseCard"; // your course card component
import { fetchAndMapCourses } from "../utils/mapCourses";
import Loader from "./Loader";

const CARD_WIDTH = 340;
const GAP = 24;
const AUTO_ROTATE_INTERVAL = 4000;

const HeroCoursesCarousel = ({ darkMode }) => {
  const [courses, setCourses] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const intervalRef = useRef(null);

  /* ================= FETCH COURSES ================= */
  useEffect(() => {
    fetchAndMapCourses()
      .then((res) => setCourses(res))
      .catch(console.error);
  }, []);

  /* ================= RESPONSIVE ================= */
  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 640) setCardsPerView(1);
      else if (window.innerWidth < 1024) setCardsPerView(2);
      else setCardsPerView(3);
    };

    updateCardsPerView();
    window.addEventListener("resize", updateCardsPerView);
    return () => window.removeEventListener("resize", updateCardsPerView);
  }, []);

  /* ================= AUTO SLIDE ================= */
  useEffect(() => {
    if (courses.length <= cardsPerView) return;

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) =>
        prev >= courses.length - cardsPerView ? 0 : prev + 1
      );
    }, AUTO_ROTATE_INTERVAL);

    return () => clearInterval(intervalRef.current);
  }, [courses, cardsPerView]);

  /* ================= NAVIGATION ================= */
  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? Math.max(courses.length - cardsPerView, 0) : prev - 1
    );
  }, [courses.length, cardsPerView]);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) =>
      prev >= courses.length - cardsPerView ? 0 : prev + 1
    );
  }, [courses.length, cardsPerView]);

  /* ================= CALCULATIONS ================= */
  const visibleWidth = courses.length
    ? Math.min(cardsPerView, courses.length) * CARD_WIDTH +
      (Math.min(cardsPerView, courses.length) - 1) * GAP
    : 0;

  const translateX = Math.min(currentIndex, courses.length - cardsPerView) * (CARD_WIDTH + GAP);

  /* ================= CARDS ================= */
  const cards = useMemo(
    () =>
      courses.map((course) => (
        <div key={course.id} style={{ width: CARD_WIDTH }} className="flex-shrink-0">
          <CourseCard course={course} darkMode={darkMode} />
        </div>
      )),
    [courses, darkMode]
  );

  if (!courses.length) return <Loader />;

  return (
    <section
      className={`relative overflow-hidden py-16 transition-colors duration-500
        ${darkMode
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

      {/* Carousel container */}
      <div className="relative max-w-7xl mx-auto px-6 md:px-16 z-10">
        <h2 className="text-center font-bold mb-12 text-[clamp(1.6rem,3vw,2.5rem)]">
          Our{" "}
          <span className={darkMode ? "text-blue-400" : "text-blue-600"}>
            Courses
          </span>
        </h2>

        <div className="relative flex justify-center items-center">
          {/* LEFT ARROW */}
          <button
            onClick={prevSlide}
            className={`hidden sm:flex absolute left-0 md:-left-10 top-1/2 -translate-y-1/2
              p-3 rounded-full shadow-md z-20
              ${darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"}`}
          >
            <FaChevronLeft />
          </button>

          {/* VIEWPORT */}
          <div className="overflow-hidden" style={{ width: visibleWidth }}>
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

          {/* RIGHT ARROW */}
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

export default memo(HeroCoursesCarousel);
