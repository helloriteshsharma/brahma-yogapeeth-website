import React, { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { getTestimonials } from "../api/api";

const CARD_WIDTH = 340;
const GAP = 24;
const VISIBLE_CARDS = 3;
const AUTO_ROTATE_INTERVAL = 4000;
const TEXT_LIMIT = 150;

const HeroTestimonialsCarousel = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [expandedCards, setExpandedCards] = useState({});
  const [loading, setLoading] = useState(true);

  // ================= FETCH TESTIMONIALS =================
  useEffect(() => {
    let mounted = true;

    const fetchTestimonials = async () => {
      setLoading(true);
      try {
        const res = await getTestimonials();
        if (!mounted) return;

        const data = Array.isArray(res.data) ? res.data : [];
        setTestimonials(data);
      } catch (error) {
        console.error("Failed to load testimonials:", error);
        mounted && setTestimonials([]);
      } finally {
        mounted && setLoading(false);
      }
    };

    fetchTestimonials();
    return () => (mounted = false);
  }, []);

  // ================= AUTO SLIDE =================
  useEffect(() => {
    if (testimonials.length <= VISIBLE_CARDS) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) =>
        prev >= testimonials.length - VISIBLE_CARDS ? 0 : prev + 1
      );
    }, AUTO_ROTATE_INTERVAL);

    return () => clearInterval(timer);
  }, [testimonials]);

  // ================= CONTROLS =================
  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - VISIBLE_CARDS : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev >= testimonials.length - VISIBLE_CARDS ? 0 : prev + 1
    );
  };

  const toggleExpand = (id) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  if (loading || !testimonials.length) return null;

  return (
    <section className="w-full py-16 bg-gradient-to-r from-blue-50 via-white to-blue-100">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        {/* ================= TITLE ================= */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
          What Our <span className="text-blue-600">Students Say</span>
        </h2>

        <div className="relative flex justify-center items-start">
          {/* ================= LEFT ARROW ================= */}
          <button
            onClick={prevSlide}
            className="absolute -left-10 top-1/2 -translate-y-1/2
              bg-white p-3 rounded-full
              shadow-md hover:shadow-lg transition z-20"
          >
            <FaChevronLeft />
          </button>

          {/* ================= VIEWPORT ================= */}
          <div
            className="overflow-hidden px-6 py-4"
            style={{
              width:
                CARD_WIDTH * VISIBLE_CARDS +
                GAP * (VISIBLE_CARDS - 1) +
                48,
            }}
          >
            <div
              className="flex items-start transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${
                  currentIndex * (CARD_WIDTH + GAP)
                }px)`,
              }}
            >
              {testimonials.map((t) => {
                const isExpanded = expandedCards[t.id];
                const text =
                  !isExpanded && t.feedback.length > TEXT_LIMIT
                    ? t.feedback.slice(0, TEXT_LIMIT) + "..."
                    : t.feedback;

                return (
                  <div
                    key={t.id}
                    className="flex-shrink-0"
                    style={{ width: CARD_WIDTH, marginRight: GAP }}
                  >
                    <div
                      className="rounded-2xl bg-white
                        overflow-hidden shadow-md p-6
                        transition-all duration-300
                        hover:-translate-y-2 hover:shadow-2xl
                        hover:ring-2 hover:ring-blue-400/50"
                    >
                      <div className="flex flex-col items-center text-center">
                        <img
                          src={t.photoUrl}
                          alt={t.name}
                          className="w-28 h-28 md:w-32 md:h-32 rounded-full
                            object-cover mb-4 border-4 border-white/70"
                        />

                        <h3 className="text-xl md:text-2xl font-bold mb-2 text-gray-900">
                          {t.name}
                        </h3>

                        <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                          {text}{" "}
                          {t.feedback.length > TEXT_LIMIT && (
                            <span
                              onClick={() => toggleExpand(t.id)}
                              className="text-blue-600 cursor-pointer ml-1 font-medium"
                            >
                              {isExpanded ? "Read Less" : "Read More"}
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ================= RIGHT ARROW ================= */}
          <button
            onClick={nextSlide}
            className="absolute -right-10 top-1/2 -translate-y-1/2
              bg-white p-3 rounded-full
              shadow-md hover:shadow-lg transition z-20"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroTestimonialsCarousel;
