import React, { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { getAllCourses } from "../api/api";
import { mapBackendCourses } from "../utils/mapCourses";

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [fadeSlide, setFadeSlide] = useState(true);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const COURSES_PER_PAGE = 6;

  // ================= LOAD COURSES =================
  useEffect(() => {
    const loadCourses = async () => {
      try {
        setLoading(true);

        const data = await getAllCourses();
        const mappedCourses = mapBackendCourses(data);

        // ✅ Show only visible courses
        const visibleCourses = mappedCourses.filter(
          (course) => course.isVisible
        );

        setCourses(visibleCourses);
      } catch (error) {
        console.error("Failed to load courses", error);
      } finally {
        setLoading(false);
      }
    };

    loadCourses();
  }, []);

  // ✅ Correct logging
  useEffect(() => {
    console.log("Loaded courses:", courses);
  }, [courses]);

  // ================= PAGINATION =================
  const totalPages = Math.max(
    1,
    Math.ceil(courses.length / COURSES_PER_PAGE)
  );

  const startIndex = (currentPage - 1) * COURSES_PER_PAGE;
  const currentCourses = courses.slice(
    startIndex,
    startIndex + COURSES_PER_PAGE
  );

  const goToPage = (page) => {
    if (page === currentPage) return;

    setFadeSlide(false);
    setTimeout(() => {
      setCurrentPage(Math.min(Math.max(1, page), totalPages));
      setFadeSlide(true);
    }, 200);
  };

  // ================= NAVIGATION =================
  const handleEnrollClick = (course) =>
    navigate("/enroll", { state: { course } });

  const handleMoreDetails = (course) =>
    navigate("/courseDetails", { state: { course } });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  return (
    <section className="w-full min-h-screen px-6 md:px-16 pt-28 pb-28 bg-gradient-to-br from-blue-100 via-blue-50 to-purple-100">
      {/* HEADING */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Our{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500">
            Yoga Courses
          </span>
        </h2>
        <p className="text-gray-700 max-w-xl mx-auto">
          Explore our carefully curated yoga courses designed for all levels.
        </p>
      </div>

      {/* COURSES GRID */}
      <div className="max-w-7xl mx-auto">
        {loading ? (
          <div className="grid gap-8 md:grid-cols-3">
            {Array.from({ length: COURSES_PER_PAGE }).map((_, i) => (
              <div
                key={i}
                className="h-96 bg-gray-200 rounded-2xl animate-pulse"
              />
            ))}
          </div>
        ) : currentCourses.length === 0 ? (
          <p className="text-center text-xl">
            No courses available at the moment.
          </p>
        ) : (
          <div
            className={`grid gap-8 md:grid-cols-3 transition-all duration-500 ${
              fadeSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            {currentCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col hover:scale-105 transition"
              >
                {/* IMAGE */}
                <div className="h-64 overflow-hidden">
                  <img
                    src={
                      course.imageUrl ||
                      course.optionImage1 ||
                      course.optionImage2 ||
                      course.optionImage3 ||
                      "/placeholder.jpg"
                    }
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* INFO */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-2xl font-semibold">{course.title}</h3>

                  <p className="text-gray-700 mt-2">
                    {course.shortDescription}
                  </p>

                  <p className="mt-2">
                    <b>Schedule:</b> {course.schedule}
                  </p>

                  <p>
                    <b>Duration:</b> {course.duration}
                  </p>

                  <p>
                    <b>Price:</b> ₹{course.price}
                  </p>

                  {/* BUTTONS */}
                  <div className="flex gap-3 mt-auto pt-4">
                    <button
                      onClick={() => handleEnrollClick(course)}
                      className="flex-1 py-3 rounded-lg text-white bg-blue-600 hover:bg-blue-700"
                    >
                      Enroll
                    </button>
                    <button
                      onClick={() => handleMoreDetails(course)}
                      className="flex-1 py-3 rounded-lg text-white bg-green-600 hover:bg-green-700"
                    >
                      More Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* PAGINATION */}
      {!loading && courses.length > COURSES_PER_PAGE && (
        <div className="flex justify-center items-center gap-4 mt-8">
          <button
            onClick={() => currentPage > 1 && goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-3 rounded-full bg-gray-800 text-white hover:bg-gray-700 disabled:opacity-40"
          >
            <FaChevronLeft size={18} />
          </button>

          <span className="font-medium">
            Page {currentPage} / {totalPages}
          </span>

          <button
            onClick={() =>
              currentPage < totalPages && goToPage(currentPage + 1)
            }
            disabled={currentPage === totalPages}
            className="p-3 rounded-full bg-gray-800 text-white hover:bg-gray-700 disabled:opacity-40"
          >
            <FaChevronRight size={18} />
          </button>
        </div>
      )}
    </section>
  );
};

export default Courses;
