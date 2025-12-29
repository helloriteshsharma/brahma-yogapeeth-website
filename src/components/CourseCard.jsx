/* ===============================
   CourseCard.jsx
================================ */

import React from "react";

export function CourseCard({ course, onClick }) {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer rounded-2xl bg-white shadow hover:shadow-lg transition-transform transform hover:-translate-y-1 overflow-hidden"
    >
      {/* Course Image */}
      <img
        src={course.images[0]}
        alt={course.title}
        className="h-48 w-full object-cover"
      />

      {/* Course Details */}
      <div className="p-5 space-y-2">
        <h3 className="text-xl font-semibold">{course.title}</h3>
        <p className="text-gray-600 text-sm">{course.shortDescription}</p>

        <div className="flex justify-between items-center pt-3">
          <span className="font-bold text-orange-500">₹{course.price}</span>
          <span className="text-sm text-gray-500">⭐ {course.rating}</span>
        </div>
      </div>
    </div>
  );
}

export default CourseCard;
