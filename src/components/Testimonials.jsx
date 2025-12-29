import React, { useState, useEffect } from "react";
import { FaStar } from "react-icons/fa";
import { getTestimonials } from "../api/api"; // ✅ Use central API

const TestimonialCard = ({ testimonial }) => {
  const [expanded, setExpanded] = useState(false);

  const words = testimonial.feedback.split(" ");
  const isLong = words.length > 50;
  const displayedText = !expanded && isLong
    ? words.slice(0, 50).join(" ") + "..."
    : testimonial.feedback;

  return (
    <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6 flex flex-col items-center text-center">
      {/* Profile Image */}
      <img
        src={testimonial.photoUrl}
        alt={testimonial.name}
        className="w-24 h-24 rounded-full object-cover mb-4 border-4 border-yellow-400 p-1"
      />

      {/* Name */}
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
        {testimonial.name}
      </h3>

      {/* Star Rating */}
      <div className="flex justify-center text-yellow-400 mb-4">
        {[...Array(5)].map((_, i) => (
          <FaStar
            key={i}
            className={i < testimonial.rating ? "fill-current" : "text-gray-300"}
          />
        ))}
      </div>

      {/* Feedback */}
      <p className="text-gray-700 dark:text-gray-200">
        {displayedText}
        {isLong && (
          <span
            onClick={() => setExpanded(!expanded)}
            className="text-blue-600 dark:text-blue-400 cursor-pointer ml-1"
          >
            {expanded ? "Show Less" : "Read More"}
          </span>
        )}
      </p>
    </div>
  );
};

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTestimonials()
      .then((res) => {
        setTestimonials(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching testimonials:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section className="py-16 bg-gray-50 dark:bg-gray-900 flex justify-center">
        <p className="text-gray-700 dark:text-gray-200">Loading testimonials...</p>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-6 md:px-16 space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 dark:text-white">
          Testimonials
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
