import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function CourseDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const course = state?.course;

  const [selectedAccommodation, setSelectedAccommodation] = useState(
    course?.accommodation?.[0]
  );

  if (!course) return <p className="text-center mt-20">Course not found</p>;

  return (
    <section className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 space-y-10">

        {/* Course Title & Short Description */}
        <div>
          <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
          <p className="text-gray-700 max-w-3xl">{course.shortDescription}</p>
        </div>

        {/* Course Images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {course.images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt="yoga"
              className="h-56 w-full rounded-xl object-cover"
            />
          ))}
        </div>

        {/* Long Description */}
        <div>
          <h2 className="text-2xl font-bold mt-6 mb-2">Course Overview</h2>
          <p className="text-gray-700 whitespace-pre-line">{course.longDescription}</p>
        </div>

        {/* Course Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
          <p><b>Category:</b> {course.category}</p>
          <p><b>Date:</b> {course.schedule}</p>
          <p><b>Duration:</b> {course.duration}</p>
          <p className="text-2xl font-bold text-orange-500">₹{course.price}</p>
        </div>

        {/* Instructor Info */}
        <div className="flex flex-col md:flex-row gap-6 bg-white p-6 rounded-xl shadow">
          <img
            src={course.instructorImage}
            alt={course.instructor}
            className="w-24 h-24 rounded-full object-cover"
          />
          <div>
            <h3 className="text-xl font-semibold">{course.instructor}</h3>
             <p className="text-gray-600 mb-2">{course.instructorRole}</p>
            <p className="text-gray-700 whitespace-pre-line">{course.instructorDescription}</p>
          </div>
        </div>

        {/* Accommodation Options */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Choose Accommodation</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {course.accommodation.map((item, i) => (
              <label
                key={i}
                className={`border rounded-xl p-4 cursor-pointer transition ${
                  selectedAccommodation?.type === item.type
                    ? "border-blue-500 shadow"
                    : "border-gray-300"
                }`}
              >
                <input
                  type="radio"
                  name="accommodation"
                  className="hidden"
                  checked={selectedAccommodation?.type === item.type}
                  onChange={() => setSelectedAccommodation(item)}
                />

                {item.image && (
                  <img
                    src={item.image}
                    alt={item.type}
                    className="h-40 w-full object-cover rounded-lg mb-3"
                  />
                )}

                <p className="font-semibold">{item.type}</p>
                <p className="text-gray-600">₹{item.price} / day</p>
              </label>
            ))}
          </div>
        </div>

        {/* Enroll Button */}
        <div className="flex justify-end">
          <button
            onClick={() =>
              navigate("/enroll", { state: { course, selectedAccommodation } })
            }
            className="px-10 py-4 rounded-xl text-white text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600"
          >
            Enroll Now
          </button>
        </div>

      </div>
    </section>
  );
}

export default CourseDetails;
