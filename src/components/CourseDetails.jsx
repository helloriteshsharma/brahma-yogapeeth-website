import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function CourseDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const course = state?.course;

  // SAFE DEFAULT
  const [selectedAccommodation, setSelectedAccommodation] = useState(
    course?.accommodations?.length ? course.accommodations[0] : null
  );

  // Debug: Log initial state
  console.log("Course loaded:", course);
  console.log("Initial selectedAccommodation:", selectedAccommodation);

  if (!course) {
    return <p className="text-center mt-20 text-red-600">Course not found</p>;
  }

  const handleSelectAccommodation = (item) => {
    console.log("Accommodation clicked:", item);
    setSelectedAccommodation(item);
  };

  return (
    <section className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 space-y-10">

        {/* ================= TITLE ================= */}
        <div>
          <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
          <p className="text-gray-700 max-w-3xl">{course.shortDescription}</p>
        </div>

        {/* ================= COURSE IMAGES ================= */}
       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {course.optionImage1 && (
                <img
                  src={course.optionImage1}
                  alt="Course Image 1"
                  className="h-56 w-full rounded-xl object-cover"
                />
              )}

              {course.optionImage2 && (
                <img
                  src={course.optionImage2}
                  alt="Course Image 2"
                  className="h-56 w-full rounded-xl object-cover"
                />
              )}

              {course.optionImage3 && (
                <img
                  src={course.optionImage3}
                  alt="Course Image 3"
                  className="h-56 w-full rounded-xl object-cover"
                />
              )}
            </div>


        {/* ================= OVERVIEW ================= */}
        <div>
          <h2 className="text-2xl font-bold mt-6 mb-2">Course Overview</h2>
          <p className="text-gray-700 whitespace-pre-line">{course.longDescription}</p>
        </div>

        {/* ================= COURSE INFO ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
          <p><b>Category:</b> {course.category}</p>
          <p><b>Date:</b> {course.schedule}</p>
          <p><b>Duration:</b> {course.duration}</p>
          <p className="text-2xl font-bold text-orange-500">₹{course.price}</p>
        </div>

        {/* ================= INSTRUCTOR ================= */}
        {course.instructor && (
          <div className="flex flex-col md:flex-row gap-6 bg-white p-6 rounded-xl shadow">
            <img
              src={course.instructor.imageUrl}
              alt={course.instructor.name}
              className="w-24 h-24 rounded-full object-cover"
            />
            <div>
              <h3 className="text-xl font-semibold">{course.instructor.name}</h3>
              <p className="text-gray-600 mb-2">{course.instructor.role}</p>
              <p className="text-gray-700 whitespace-pre-line">{course.instructor.description}</p>
            </div>
          </div>
        )}

        {/* ================= ACCOMMODATION ================= */}
        {course.accommodations?.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Choose Accommodation</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {course.accommodations.map(item => (
                <label
                  key={item.id}
                  className={`border rounded-xl p-4 cursor-pointer transition ${
                    selectedAccommodation?.id === item.id
                      ? "border-blue-500 shadow-lg"
                      : "border-gray-300"
                  }`}
                  onClick={() => handleSelectAccommodation(item)} // click label to select
                >
                  <input
                    type="radio"
                    name="accommodation"
                    hidden
                    checked={selectedAccommodation?.id === item.id}
                    readOnly // prevent React warning
                  />

                  {item.imageUrl && (
                    <img
                      src={item.imageUrl}
                      alt={item.type}
                      className="h-40 w-full object-cover rounded-lg mb-3"
                    />
                  )}

                  <p className="font-semibold">{item.type}</p>
                  <p className="text-gray-600">₹{item.price} / day</p>
                </label>
              ))}
            </div>

            {/* Debug: show selected accommodation */}
            <p className="mt-4 text-gray-800 font-semibold">
              Selected: {selectedAccommodation?.type || "None"}
            </p>
          </div>
        )}

        {/* ================= ACTION BUTTONS ================= */}
        <div className="flex justify-between mt-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-6 py-2 rounded-xl bg-gray-300 text-gray-700 hover:bg-gray-400 transition"
          >
            ← Back
          </button>

          <button
            onClick={() =>
              navigate("/enroll", { state: { course, selectedAccommodation } })
            }
            className="px-10 py-4 rounded-xl text-white text-lg font-semibold
              bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-105 transition-transform"
          >
            Enroll Now
          </button>
        </div>

      </div>
    </section>
  );
}

export default CourseDetails;
