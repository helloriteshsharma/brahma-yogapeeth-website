import React, { useState } from "react";

const CourseCard = ({ course, onEnroll, onDetails }) => {
  const [expanded, setExpanded] = useState(false);

  const words = course.shortDescription.split(" ");
  const isLong = words.length > 35;
  const displayedText =
    !expanded && isLong
      ? words.slice(0, 35).join(" ") + "..."
      : course.shortDescription;

  return (
    <div
      className="
        w-full h-full
        bg-gradient-to-br from-blue-50 via-white to-blue-100
        rounded-2xl overflow-hidden
        shadow-lg hover:shadow-2xl
        transition-all duration-500
        flex flex-col
      "
    >
      {/* IMAGE */}
      <div className="h-[45%] w-full overflow-hidden relative group">
        {course.imageUrl ? (
          <img
            src={course.imageUrl}
            alt={course.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-blue-100">
            No Image
          </div>
        )}

        {/* overlay */}
        <div className="
          absolute inset-0
          bg-gradient-to-t from-black/25 to-transparent
          opacity-80
        " />
      </div>

      {/* CONTENT */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-gray-900 truncate">
            {course.title}
          </h3>

          <p className="text-gray-700 text-sm leading-relaxed">
            {displayedText}
            {isLong && (
              <span
                onClick={() => setExpanded(!expanded)}
                className="text-blue-600 cursor-pointer ml-1 font-medium"
              >
                {expanded ? " Show Less" : " Read More"}
              </span>
            )}
          </p>

          <p className="text-sm text-gray-700">
            <span className="font-semibold">Schedule:</span> {course.schedule}
          </p>

          <p className="text-sm text-gray-700">
            <span className="font-semibold">Mode:</span> {course.mode}
          </p>

          <p className="text-blue-600 font-bold text-lg">
            ₹{course.price}
          </p>
        </div>

        {/* BUTTONS */}
        <div className="flex gap-3 mt-5">
          <button
            onClick={() => onEnroll(course)}
            className="
              flex-1 py-2.5 rounded-md font-semibold text-white
              bg-blue-600 hover:bg-blue-700
              transition
            "
          >
            Enroll
          </button>

          <button
            onClick={() => onDetails(course)}
            className="
              flex-1 py-2.5 rounded-md font-semibold
              border border-gray-300
              text-gray-700
              hover:bg-gray-100
              transition
            "
          >
            Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
