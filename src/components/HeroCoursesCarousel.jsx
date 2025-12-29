import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { dummyCourses } from "../data/dummyCourses"; // ✅ dummy data

const CARD_WIDTH = 340;
const GAP = 24;
const VISIBLE_CARDS = 3;
const AUTO_ROTATE_INTERVAL = 4000;

const HeroCoursesCarousel = () => {
  const [courses, setCourses] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    setCourses(dummyCourses);
  }, []);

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
      prev === 0 ? Math.max(courses.length - VISIBLE_CARDS, 0) : prev - 1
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
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
          Our <span className="text-blue-600">Yoga Courses</span>
        </h2>

        {/* Carousel */}
        <div className="relative flex justify-center items-center">

          {/* Left Arrow */}
          {courses.length > VISIBLE_CARDS && (
            <button
              onClick={prevSlide}
              className="absolute -left-10 top-1/2 -translate-y-1/2 z-20 bg-white p-3 rounded-full shadow-md hover:shadow-lg transition"
            >
              <FaChevronLeft />
            </button>
          )}

          {/* Viewport */}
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
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="flex-shrink-0"
                  style={{ width: CARD_WIDTH, marginRight: GAP }}
                >
                  {/* Card like Course Section */}
                  <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col hover:scale-105 transition h-full">
                    {/* Image */}
                    <div className="h-64 overflow-hidden">
                      <img
                        src={course.images[0]}
                        alt={course.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="text-2xl font-semibold">{course.title}</h3>
                      <p className="text-gray-700 mt-2 line-clamp-3">{course.longDescription}</p>
                      <p className="text-gray-700 mt-1">{course.instructorRole}</p>
                      <p className="text-gray-700 mt-1">{course.instructor}</p>

                      <div className="flex justify-between items-center mt-3">
                        <span className="font-bold text-orange-500">₹{course.price}</span>
                        <span className="text-sm text-gray-500">⭐ {course.rating}</span>
                      </div>

                      {/* Buttons */}
                      <div className="flex gap-2 mt-4">
                        <button
                          onClick={() => handleEnrollClick(course)}
                          className="flex-1 py-2 rounded-lg text-white bg-blue-600 hover:bg-blue-700"
                        >
                          Enroll
                        </button>
                        <button
                          onClick={() => handleMoreDetails(course)}
                          className="flex-1 py-2 rounded-lg text-white bg-green-600 hover:bg-green-700"
                        >
                          More Details
                        </button>
                      </div>
                    </div>
                  </div>
                  {/* End Card */}
                </div>
              ))}
            </div>
          </div>

          {/* Right Arrow */}
          {courses.length > VISIBLE_CARDS && (
            <button
              onClick={nextSlide}
              className="absolute -right-10 top-1/2 -translate-y-1/2 z-20 bg-white p-3 rounded-full shadow-md hover:shadow-lg transition"
            >
              <FaChevronRight />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroCoursesCarousel;
