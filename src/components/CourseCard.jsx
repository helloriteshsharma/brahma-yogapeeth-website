import React, { useEffect } from "react";

export function CourseCard({ course, onClick }) {
  // 🔹 Determine course image with fallback
  const courseImage =
    course.optionImage1 ||
    course.optionImage2 ||
    course.optionImage3 ||
    course.imageUrl ||
    "/placeholder.jpg";

  // 🔹 DEBUG: log course, instructor, and images
  useEffect(() => {
    console.group(`CourseCard Debug - ${course?.title || "No Title"}`);
    console.log("Course ID:", course?.id);
    console.log("Title:", course?.title);
    console.log("Short Description:", course?.shortDescription);
    console.log("Price:", course?.price);
    console.log("Rating:", course?.rating);

    // Images
    console.log("Option Image 1:", course?.optionImage1);
    console.log("Option Image 2:", course?.optionImage2);
    console.log("Option Image 3:", course?.optionImage3);
    console.log("Main imageUrl:", course?.imageUrl);
    console.log("Selected courseImage:", courseImage);

    // Instructor
    if (course?.instructor) {
      console.log("Instructor Name:", course.instructor.name);
      console.log("Instructor Role:", course.instructor.role);
      console.log("Instructor Image:", course.instructor.imageUrl);
    } else {
      console.log("No instructor info available");
    }
    console.groupEnd();
  }, [course, courseImage]);

  return (
    <div
      onClick={onClick}
      className="cursor-pointer rounded-xl bg-white shadow-sm hover:shadow-md transition-transform transform hover:-translate-y-1 overflow-hidden w-full sm:w-72"
    >
      {/* Course Image */}
      <div className="w-full h-36 overflow-hidden rounded-t-xl">
        <img
          src={courseImage}
          alt={course.title}
          className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* Course Details */}
      <div className="p-3 flex flex-col gap-1">
        <h3
          className="text-lg font-semibold text-gray-800 truncate"
          title={course.title}
        >
          {course.title}
        </h3>
        <p
          className="text-gray-600 text-sm line-clamp-2"
          title={course.shortDescription}
        >
          {course.shortDescription}
        </p>

        <div className="flex justify-between items-center mt-2">
          <span className="font-semibold text-orange-500 text-base">
            ₹{course.price}
          </span>
          <span className="text-sm text-gray-500 flex items-center gap-1">
            ⭐ {course.rating || "-"}
          </span>
        </div>

        {/* Instructor */}
        {course.instructor?.name && (
          <p className="text-gray-700 text-xs mt-1 truncate">
            Instructor: <span className="font-medium">{course.instructor.name}</span>
          </p>
        )}
      </div>
    </div>
  );
}

export default CourseCard;
