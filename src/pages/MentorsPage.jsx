import React, { useState } from "react";
import MentorCard from "../components/MentorCard";
import { mentors } from "../data/mentors";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const MentorsPage = () => {
  const mentorsPerPage = 9; // 3x3 grid
  const [currentPage, setCurrentPage] = useState(1);
  const [fadeSlide, setFadeSlide] = useState(true);

  const totalPages = Math.ceil(mentors.length / mentorsPerPage);
  const currentMentors = mentors.slice(
    (currentPage - 1) * mentorsPerPage,
    currentPage * mentorsPerPage
  );

  const handlePrevious = () => {
    if (currentPage === 1) return;
    setFadeSlide(false);
    setTimeout(() => setCurrentPage((prev) => prev - 1), 200);
    setFadeSlide(true);
  };

  const handleNext = () => {
    if (currentPage === totalPages) return;
    setFadeSlide(false);
    setTimeout(() => setCurrentPage((prev) => prev + 1), 200);
    setFadeSlide(true);
  };

  return (
    <section
      className="w-full min-h-screen px-6 md:px-16 p-28
                 bg-gradient-to-br from-blue-100 via-blue-50 to-purple-100
                 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900
                 relative overflow-hidden"
    >
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-300/40 rounded-full filter blur-3xl animate-blob mix-blend-multiply"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-pink-300/40 rounded-full filter blur-3xl animate-blob mix-blend-multiply"></div>

      {/* Heading */}
      <div className="text-center mb-12 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          🌸 Our{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500">
            Mentors
          </span>
        </h2>
        <p className="text-gray-700 dark:text-gray-300 max-w-xl mx-auto">
          Meet our experienced mentors who guide you through every step of
          your yoga journey.
        </p>
      </div>

      {/* Mentors Grid */}
      <div className="max-w-7xl mx-auto">
        <div
          className={`flex flex-wrap justify-center gap-8 transition-all duration-500 relative z-10 ${
            fadeSlide ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {currentMentors.map((mentor) => (
            <div
              key={mentor.id}
              className="flex justify-center w-full sm:w-[48%] md:w-[31%]"
            >
              {/* Wrap MentorCard to maintain same CourseCard size */}
              <div className="w-full h-full max-w-[340px]">
                <MentorCard mentor={mentor} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-12 gap-2 items-center relative z-10">
          <button
            onClick={handlePrevious}
            disabled={currentPage === 1}
            className="px-3 py-2 rounded-full bg-gray-800 text-white hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <FaChevronLeft />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-4 py-2 rounded-md font-medium transition
                ${
                  currentPage === page
                    ? "bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className="px-3 py-2 rounded-full bg-gray-800 text-white hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <FaChevronRight />
          </button>
        </div>
      )}
    </section>
  );
};

export default MentorsPage;
