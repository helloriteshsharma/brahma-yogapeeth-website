import React, {
  useState,
  useEffect,
  useMemo,
  useRef,
  memo,
  useCallback,
} from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Lightbox from "../components/Lightbox";
import { getGalleryImages } from "../api/api";

const CARD_WIDTH = 340;
const GAP = 24;
const AUTO_ROTATE_INTERVAL = 4000;

const GalleryCarousel = ({ darkMode = false }) => {
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const intervalRef = useRef(null);

  /* ================= FETCH IMAGES ================= */
  useEffect(() => {
    getGalleryImages()
      .then((res) => setImages(Array.isArray(res.data) ? res.data : []))
      .catch((err) => console.error("Failed to fetch gallery images:", err));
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
    if (images.length <= cardsPerView) return;

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) =>
        prev >= images.length - cardsPerView ? 0 : prev + 1
      );
    }, AUTO_ROTATE_INTERVAL);

    return () => clearInterval(intervalRef.current);
  }, [images, cardsPerView]);

  /* ================= NAVIGATION ================= */
  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - cardsPerView : prev - 1
    );
  }, [images.length, cardsPerView]);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) =>
      prev >= images.length - cardsPerView ? 0 : prev + 1
    );
  }, [images.length, cardsPerView]);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  /* ================= CALCULATIONS ================= */
  const visibleWidth =
    cardsPerView * CARD_WIDTH + (cardsPerView - 1) * GAP;
  const translateX = currentIndex * (CARD_WIDTH + GAP);

  /* ================= CARDS ================= */
  const cards = useMemo(
    () =>
      images.map((img, idx) => (
        <div key={idx} style={{ width: CARD_WIDTH }} className="flex-shrink-0">
          <div
            onClick={() => openLightbox(idx)}
            className={`cursor-pointer border rounded-2xl shadow-lg overflow-hidden
              transition-shadow hover:shadow-2xl
              ${darkMode ? "border-indigo-400 bg-gray-800" : "border-orange-400 bg-white"}`}
          >
            <img
              src={img.imageUrl}
              alt={img.title || "Gallery Image"}
              className="w-full h-[240px] object-cover"
              loading="lazy"
            />
          </div>
        </div>
      )),
    [images, darkMode]
  );

  if (!images.length) return null;

  return (
    <section
      className={`relative overflow-hidden py-20 transition-colors duration-500
        ${darkMode
          ? "bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700"
          : "bg-gradient-to-r from-blue-50 via-white to-blue-100"
        }`}
    >
      {/* Decorative blobs */}
      <div
        className={`absolute top-0 -left-20 w-72 h-72 rounded-full blur-3xl animate-pulse-slow
          ${darkMode ? "bg-purple-500/30" : "bg-purple-200/30"}`}
      />
      <div
        className={`absolute bottom-0 -right-24 w-96 h-96 rounded-full blur-3xl animate-pulse-slow
          ${darkMode ? "bg-pink-500/20" : "bg-pink-200/20"}`}
      />

      {/* CONTAINER */}
      <div className="relative max-w-7xl mx-auto px-6 md:px-6 z-10">
        {/* TITLE */}
        <h2 className="text-center font-bold mb-12 text-[clamp(1.6rem,3vw,2.5rem)]">
          Our{" "}
          <span className={darkMode ? "text-blue-400" : "text-blue-600"}>
            Gallery
          </span>
        </h2>

        {/* CAROUSEL */}
        <div className="relative flex justify-center items-center">
          {/* LEFT */}
          <button
            onClick={prevSlide}
            className={`hidden md:flex absolute left-0 md:-left-10 top-1/2 -translate-y-1/2
              p-3 rounded-full shadow-md z-20
              ${darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"}`}
          >
            <FaChevronLeft />
          </button>

          {/* VIEWPORT */}
          <div className="overflow-hidden" style={{ width: visibleWidth }}>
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
            className={`hidden md:flex absolute right-0 md:-right-10 top-1/2 -translate-y-1/2
              p-3 rounded-full shadow-md z-20
              ${darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"}`}
          >
            <FaChevronRight />
          </button>
        </div>

        {/* Lightbox */}
        {lightboxOpen && (
          <Lightbox
            images={images}
            startIndex={currentIndex}
            onClose={() => setLightboxOpen(false)}
            onJumpTo={(index) => setCurrentIndex(index)}
          />
        )}
      </div>
    </section>
  );
};

export default memo(GalleryCarousel);
