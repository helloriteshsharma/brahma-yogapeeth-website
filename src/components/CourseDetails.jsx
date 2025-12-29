import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaClock,
  FaCalendarAlt,
  FaDesktop,
  FaStar,
  FaTag,
} from "react-icons/fa";

const CourseDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const course = location.state?.course;

  if (!course) {
    return (
      <p className="text-center mt-10 text-lg font-medium text-gray-700">
        Course not found!
      </p>
    );
  }

  return (
    <section
      className="
        min-h-screen pt-24 pb-16
        bg-gradient-to-r from-blue-50 via-white to-blue-100
      "
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* LEFT — COURSE DETAILS */}
          <div className="lg:col-span-2 space-y-8">

            {/* Image */}
            {course.imageUrl && (
              <div className="relative overflow-hidden rounded-3xl shadow-xl">
                <img
                  src={course.imageUrl}
                  alt={course.title}
                  className="w-full max-h-96 object-cover"
                />
                {/* Hero-style overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
            )}

            {/* Title */}
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
              {course.title}
            </h2>

            {/* Short Description */}
            {course.shortDescription && (
              <p className="text-lg text-gray-700">
                {course.shortDescription}
              </p>
            )}

            {/* Full Description */}
            {course.description && (
              <p className="text-gray-700 leading-relaxed">
                {course.description}
              </p>
            )}

            {/* Meta Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
              {course.instructor && (
                <div className="flex items-center gap-2">
                  <FaUser className="text-orange-500" />
                  <span><b>Instructor:</b> {course.instructor}</span>
                </div>
              )}
              {course.duration && (
                <div className="flex items-center gap-2">
                  <FaClock className="text-orange-500" />
                  <span><b>Duration:</b> {course.duration}</span>
                </div>
              )}
              {course.schedule && (
                <div className="flex items-center gap-2">
                  <FaCalendarAlt className="text-orange-500" />
                  <span><b>Schedule:</b> {course.schedule}</span>
                </div>
              )}
              {course.mode && (
                <div className="flex items-center gap-2">
                  <FaDesktop className="text-orange-500" />
                  <span><b>Mode:</b> {course.mode}</span>
                </div>
              )}
              {course.rating != null && (
                <div className="flex items-center gap-2">
                  <FaStar className="text-yellow-400" />
                  <span><b>Rating:</b> {course.rating} / 5</span>
                </div>
              )}
              {course.category && (
                <div className="flex items-center gap-2">
                  <FaTag className="text-orange-500" />
                  <span><b>Category:</b> {course.category}</span>
                </div>
              )}
            </div>

            {/* Syllabus */}
            {course.syllabus && course.syllabus.length > 0 && (
              <div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                  Syllabus
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  {course.syllabus.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* RIGHT — ENROLL CARD */}
          <div>
            <div
              className="
                sticky top-28
                rounded-3xl overflow-hidden
                shadow-2xl border border-white/40
                bg-gradient-to-br from-blue-50 via-white to-blue-100
              "
            >
              {/* Image */}
              {course.imageUrl && (
                <div className="relative overflow-hidden">
                  <img
                    src={course.imageUrl}
                    alt={course.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>
              )}

              {/* Content */}
              <div className="p-6 space-y-4">

                <h3 className="text-xl font-bold text-gray-900">
                  {course.title}
                </h3>

                <div className="space-y-2 text-gray-700">
                  {course.schedule && (
                    <p><b>Schedule:</b> {course.schedule}</p>
                  )}
                  {course.mode && (
                    <p><b>Mode:</b> {course.mode}</p>
                  )}
                  {course.price != null && (
                    <p className="text-2xl font-bold text-orange-500">
                      ₹ {course.price}
                    </p>
                  )}
                </div>

                {/* Enroll */}
                <button
                  onClick={() => navigate("/enroll", { state: { course } })}
                  className="
                    w-full py-3 rounded-xl font-semibold text-white
                    bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500
                    hover:from-purple-500 hover:via-pink-500 hover:to-orange-500
                    transition-all shadow-lg hover:shadow-xl
                  "
                >
                  Enroll Now
                </button>

                {/* Back */}
                <button
                  onClick={() => navigate(-1)}
                  className="
                    w-full py-3 rounded-xl font-medium
                    bg-gray-200 text-gray-800
                    hover:bg-gray-300 transition
                  "
                >
                  ← Back
                </button>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CourseDetails;
