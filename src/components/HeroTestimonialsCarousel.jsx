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

const CARD_WIDTH_DESKTOP = 340;
const CARD_WIDTH_TABLET = 280;
const CARD_WIDTH_MOBILE = 220;

const CARD_HEIGHT_DESKTOP = 520;
const CARD_HEIGHT_TABLET = 460;
const CARD_HEIGHT_MOBILE = 400;

const GAP = 24;
const AUTO_ROTATE_INTERVAL = 4000;
const STORAGE_KEY = "testimonialModal";

const HeroTestimonialsCarousel = ({ darkMode }) => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [cardWidth, setCardWidth] = useState(CARD_WIDTH_DESKTOP);
  const [cardHeight, setCardHeight] = useState(CARD_HEIGHT_DESKTOP);
  const [modalTestimonial, setModalTestimonial] = useState(null);

  const intervalRef = useRef(null);

  // Fetch testimonials
  useEffect(() => {
    getTestimonials()
      .then((res) => setTestimonials(res.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // Responsive adjustments
  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setCardsPerView(1);
        setCardWidth(CARD_WIDTH_MOBILE);
        setCardHeight(CARD_HEIGHT_MOBILE);
      } else if (width < 1024) {
        setCardsPerView(2);
        setCardWidth(CARD_WIDTH_TABLET);
        setCardHeight(CARD_HEIGHT_TABLET);
      } else {
        setCardsPerView(3);
        setCardWidth(CARD_WIDTH_DESKTOP);
        setCardHeight(CARD_HEIGHT_DESKTOP);
      }
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Auto-rotate
  useEffect(() => {
    if (testimonials.length <= cardsPerView || modalTestimonial) return;

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) =>
        prev >= testimonials.length - cardsPerView ? 0 : prev + 1
      );
    }, AUTO_ROTATE_INTERVAL);

    return () => clearInterval(intervalRef.current);
  }, [testimonials, cardsPerView, modalTestimonial]);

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

  const visibleWidth = cardsPerView * cardWidth + (cardsPerView - 1) * GAP;
  const translateX = currentIndex * (cardWidth + GAP);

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
            style={{ width: cardWidth, height: cardHeight }}
            className="flex-shrink-0"
          >
            <div
              className={`h-full p-4 md:p-6 rounded-2xl shadow-lg text-center flex flex-col justify-between
                transition-transform hover:scale-105
                ${darkMode
                  ? "bg-gray-800 text-gray-200 border border-indigo-400"
                  : "bg-white text-gray-900 border border-orange-400"
                }`}
            >
              <img
                src={t.photoUrl}
                alt={t.name}
                className={`mx-auto rounded-full object-cover border-2 ${
                  darkMode
                    ? "border-indigo-400"
                    : "border-orange-400"
                }`}
                style={{
                  width: cardWidth / 2,
                  height: cardWidth / 2,
                }}
              />

              <div>
                <h3
                  className={`font-semibold mt-4 text-sm md:text-lg`}
                  style={{ fontSize: cardWidth / 15 }}
                >
                  {t.name}
                </h3>

                <div className="flex justify-center gap-1 my-2 md:my-3">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      size={Math.max(12, cardWidth / 25)}
                      className={
                        i < t.rating ? "text-yellow-400" : "text-gray-300"
                      }
                    />
                  ))}
                </div>

                <p
                  className={`text-sm md:text-base`}
                  style={{ fontSize: cardWidth / 20 }}
                >
                  {short}
                </p>

                {short !== t.feedback && (
                  <button
                    onClick={() => handleReadMore(t)}
                    className={`mt-2 md:mt-3 font-medium hover:underline
                      ${darkMode ? "text-indigo-400" : "text-orange-500"}`}
                  >
                    Read More →
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      }),
    [testimonials, darkMode, handleReadMore, cardWidth, cardHeight]
  );

  if (loading) {
    return (
      <section
        className={`relative py-20 flex justify-center items-center
          ${darkMode
            ? "bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700"
            : "bg-gradient-to-r from-blue-50 via-white to-blue-100"
          }`}
      >
        <div
          className={`w-12 h-12 border-4 border-t-transparent border-b-transparent rounded-full animate-spin
            ${darkMode ? "border-indigo-400" : "border-orange-400"}`}
        />
      </section>
    );
  }

  if (!testimonials.length) return null;

  return (
    <section
      className={`relative overflow-hidden py-16
        ${darkMode
          ? "bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700"
          : "bg-gradient-to-r from-blue-50 via-white to-blue-100"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-16 relative">
        <h2 className="text-center font-bold mb-10 text-[clamp(1.4rem,3vw,2rem)]">
          What Our{" "}
          <span className={darkMode ? "text-blue-400" : "text-blue-600"}>
            Students Say
          </span>
        </h2>

        <div className="relative flex justify-center items-center">
          {/* Left Arrow */}
          <button
            onClick={prevSlide}
            className={`hidden sm:flex absolute left-0 md:-left-10 top-1/2 -translate-y-1/2
              p-2 md:p-3 rounded-full shadow-md transition z-20
              ${darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"}`}
          >
            <FaChevronLeft />
          </button>

          {/* Carousel */}
          <div className="overflow-hidden" style={{ width: visibleWidth }}>
            <div
              className="flex transition-transform duration-700 ease-in-out py-8 md:py-12"
              style={{
                transform: `translateX(-${translateX}px)`,
                gap: GAP,
              }}
            >
              {cards}
            </div>
          </div>

          {/* Right Arrow */}
          <button
            onClick={nextSlide}
            className={`hidden sm:flex absolute right-0 translate-x-10 z-10 p-2 md:p-3 rounded-full
              ${darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"}`}
          >
            <FaChevronRight />
          </button>
        </div>

        {/* Modal */}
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
                    ${darkMode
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
      </div>
    </section>
  );
};

export default memo(HeroTestimonialsCarousel);
