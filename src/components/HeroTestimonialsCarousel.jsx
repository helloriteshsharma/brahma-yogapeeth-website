import React, {
  useState,
  useEffect,
  useMemo,
  useRef,
  memo,
  useCallback,
} from "react";
import { FaChevronLeft, FaChevronRight, FaStar } from "react-icons/fa";
import { getTestimonials } from "../api/api";

const CARD_WIDTH = 340;
const CARD_HEIGHT = 520;
const GAP = 24;
const AUTO_ROTATE_INTERVAL = 4000;
const STORAGE_KEY = "testimonialModal";

const HeroTestimonialsCarousel = ({ darkMode }) => {
  const [testimonials, setTestimonials] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [modalTestimonial, setModalTestimonial] = useState(null);

  const intervalRef = useRef(null);

  /* ================= FETCH ================= */
  useEffect(() => {
    getTestimonials()
      .then((res) => setTestimonials(res.data || []))
      .catch(console.error);
  }, []);

  /* ================= RESPONSIVE ================= */
  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setCardsPerView(1);
      else if (window.innerWidth < 1024) setCardsPerView(2);
      else setCardsPerView(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  /* ================= AUTO SLIDE ================= */
  useEffect(() => {
    if (testimonials.length <= cardsPerView || modalTestimonial) return;

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) =>
        prev >= testimonials.length - cardsPerView ? 0 : prev + 1
      );
    }, AUTO_ROTATE_INTERVAL);

    return () => clearInterval(intervalRef.current);
  }, [testimonials, cardsPerView, modalTestimonial]);

  /* ================= NAV ================= */
  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - cardsPerView : prev - 1
    );
  }, [testimonials.length, cardsPerView]);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) =>
      prev >= testimonials.length - cardsPerView ? 0 : prev + 1
    );
  }, [testimonials.length, cardsPerView]);

  /* ================= MODAL ================= */
  const handleReadMore = useCallback((t) => {
    setModalTestimonial(t);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(t));
    document.body.style.overflow = "hidden";
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalTestimonial(null);
    localStorage.removeItem(STORAGE_KEY);
    document.body.style.overflow = "auto";
  }, []);

  /* ================= CALCULATIONS ================= */
  const visibleWidth =
    cardsPerView * CARD_WIDTH + (cardsPerView - 1) * GAP;

  const translateX = currentIndex * (CARD_WIDTH + GAP);

  /* ================= CARDS ================= */
  const cards = useMemo(
    () =>
      testimonials.map((t) => {
        const short =
          t.feedback.split(" ").length > 30
            ? t.feedback.split(" ").slice(0, 30).join(" ") + "..."
            : t.feedback;

        return (
          <div
            key={t.id}
            style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}
            className="flex-shrink-0"
          >
            <div
              className={`h-full p-6 rounded-2xl shadow-lg text-center flex flex-col justify-between
                transition-transform hover:scale-105
                ${
                  darkMode
                    ? "bg-gray-800 text-gray-200 border border-indigo-400"
                    : "bg-white text-gray-900 border border-orange-400"
                }`}
            >
              <img
                src={t.photoUrl}
                alt={t.name}
                className="w-40 h-40 mx-auto rounded-full object-cover border-2 border-orange-400 dark:border-indigo-400"
              />

              <div>
                <h3 className="text-lg font-semibold mt-4">{t.name}</h3>

                <div className="flex justify-center gap-1 my-3">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      size={14}
                      className={
                        i < t.rating ? "text-yellow-400" : "text-gray-300"
                      }
                    />
                  ))}
                </div>

                <p className="text-lg">{short}</p>

                {short !== t.feedback && (
                  <button
                    onClick={() => handleReadMore(t)}
                    className={`mt-3 font-medium hover:underline
                      ${
                        darkMode
                          ? "text-indigo-400"
                          : "text-orange-500"
                      }`}
                  >
                    Read More →
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      }),
    [testimonials, darkMode, handleReadMore]
  );

  if (!testimonials.length) return null;

  return (
    <section
      className={`relative overflow-hidden py-20
        ${
          darkMode
            ? "bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700"
            : "bg-gradient-to-r from-blue-50 via-white to-blue-100"
        }`}
    >
      {/* 🔥 SAME CONTAINER AS HERO */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 relative">
        <h2 className="text-center font-bold mb-12 text-[clamp(1.6rem,3vw,2.5rem)]">
          What Our{" "}
          <span className={darkMode ? "text-blue-400" : "text-blue-600"}>
            Students Say
          </span>
        </h2>

        {/* CAROUSEL */}
        <div className="relative flex justify-center items-center">
          {/* LEFT */}
          <button
            onClick={prevSlide}
            className={`hidden sm:flex absolute left-0 md:-left-10 top-1/2 -translate-y-1/2
              p-3 rounded-full shadow-md transition z-20
              ${darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"}`}
          >
            <FaChevronLeft />
          </button>

          {/* VIEWPORT */}
          <div
            className="overflow-hidden"
            style={{ width: visibleWidth }}
          >
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${translateX}px)`,
                gap: GAP,
              }}
            >
              {cards}
            </div>
          </div>

          {/* RIGHT */}
          <button
            onClick={nextSlide}
            className={`hidden sm:flex absolute right-0 translate-x-10 z-10 p-3 rounded-full
              ${darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"}`}
          >
            <FaChevronRight />
          </button>
        </div>
      </div>

      {/* MODAL */}
      {modalTestimonial && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center">
          <div className="bg-white dark:bg-gray-800 max-w-md w-full p-6 rounded-2xl mx-4">
            <h3 className="text-xl font-bold mb-4">
              {modalTestimonial.name}'s Feedback
            </h3>
            <p className="mb-6">{modalTestimonial.feedback}</p>
            <div className="text-right">
              <button
                onClick={handleCloseModal}
                className={`px-6 py-2 rounded-xl
                  ${
                    darkMode
                      ? "bg-indigo-400 text-gray-900"
                      : "bg-orange-500 text-white"
                  }`}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default memo(HeroTestimonialsCarousel);
