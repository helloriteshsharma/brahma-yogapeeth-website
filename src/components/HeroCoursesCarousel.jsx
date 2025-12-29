import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import CourseCard from "./CourseCard";
import { fetchCourses } from "../api/api"; // ✅ API IMPORT

const CARD_WIDTH = 340;
const GAP = 24;
const VISIBLE_CARDS = 3;
const AUTO_ROTATE_INTERVAL = 4000;

const HeroCoursesCarousel = () => {
  const [courses, setCourses] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  // ================= FETCH COURSES =================
  useEffect(() => {
    fetchCourses()
      .then((res) => {
        const activeCourses = res.data.filter((c) => c.active);
        setCourses(activeCourses);
      })
      .catch((err) =>
        console.error("Failed to fetch hero courses:", err)
      );
  }, []);

  // ================= AUTO SLIDE =================
  useEffect(() => {
    if (courses.length <= VISIBLE_CARDS) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) =>
        prev >= courses.length - VISIBLE_CARDS ? 0 : prev + 1
      );
    }, AUTO_ROTATE_INTERVAL);

    return () => clearInterval(timer);
  }, [courses]);

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? courses.length - VISIBLE_CARDS : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev >= courses.length - VISIBLE_CARDS ? 0 : prev + 1
    );
  };

  const handleEnrollClick = (course) =>
    navigate("/enroll", { state: { course } });

  const handleMoreDetails = (course) =>
    navigate("/courseDetails", { state: { course } });

  if (!courses.length) return null;

  return (
    <section className="w-full py-16 bg-gradient-to-r from-blue-50 via-white to-blue-100">
      <div className="max-w-7xl mx-auto px-6 md:px-16">

        {/* HEADING */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
          Our <span className="text-blue-600">Yoga Courses</span>
        </h2>

        {/* CAROUSEL */}
        <div className="relative flex justify-center items-center">

          {/* LEFT ARROW */}
          <button
            onClick={prevSlide}
            className="
              absolute -left-10 top-1/2 -translate-y-1/2 z-20
              bg-white p-3 rounded-full
              shadow-md hover:shadow-lg transition
            "
          >
            <FaChevronLeft />
          </button>

          {/* VIEWPORT */}
          <div
            className="overflow-hidden px-6 py-4"
            style={{
              width:
                CARD_WIDTH * VISIBLE_CARDS +
                GAP * (VISIBLE_CARDS - 1) +
                48,
            }}
          >
            <div
              className="flex items-stretch transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * (CARD_WIDTH + GAP)}px)`,
              }}
            >
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="flex-shrink-0"
                  style={{ width: CARD_WIDTH, marginRight: GAP }}
                >
                  <div
                    className="
                      h-full rounded-2xl bg-white
                      overflow-hidden shadow-md
                      transition-all duration-300
                      hover:-translate-y-2 hover:shadow-2xl
                      hover:ring-1 hover:ring-orange-200/60
                    "
                  >
                    <CourseCard
                      course={course}
                      onEnroll={handleEnrollClick}
                      onDetails={handleMoreDetails}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT ARROW */}
          <button
            onClick={nextSlide}
            className="
              absolute -right-10 top-1/2 -translate-y-1/2 z-20
              bg-white p-3 rounded-full
              shadow-md hover:shadow-lg transition
            "
          >
            <FaChevronRight />
          </button>

        </div>
      </div>
    </section>
  );
};

export default HeroCoursesCarousel;
