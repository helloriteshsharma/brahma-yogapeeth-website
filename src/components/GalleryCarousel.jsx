import React, { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Lightbox from "../components/Lightbox";
import { getGalleryImages } from "../api/api";

const CARD_WIDTH = 340;
const GAP = 24;
const VISIBLE_CARDS = 3;
const AUTO_ROTATE_INTERVAL = 4000;

const GalleryCarousel = () => {
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    getGalleryImages()
      .then((res) => setImages(Array.isArray(res.data) ? res.data : []))
      .catch((err) => console.error("Failed to fetch gallery images:", err));
  }, []);

  useEffect(() => {
    if (images.length <= VISIBLE_CARDS) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) =>
        prev >= images.length - VISIBLE_CARDS ? 0 : prev + 1
      );
    }, AUTO_ROTATE_INTERVAL);
    return () => clearInterval(timer);
  }, [images]);

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - VISIBLE_CARDS : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev >= images.length - VISIBLE_CARDS ? 0 : prev + 1
    );
  };

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  if (!images.length) return null;

  return (
    <section className="w-full py-16 bg-gradient-to-r from-blue-50 via-white to-blue-100">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
          Our <span className="text-blue-600">Gallery</span>
        </h2>

        <div className="relative flex justify-center items-center">
          <button
            onClick={prevSlide}
            className="absolute -left-10 top-1/2 -translate-y-1/2 z-20 bg-white p-3 rounded-full shadow-md hover:shadow-lg transition"
          >
            <FaChevronLeft />
          </button>

          <div
            className="overflow-hidden px-6 py-4"
            style={{
              width:
                CARD_WIDTH * VISIBLE_CARDS + GAP * (VISIBLE_CARDS - 1) + 48,
            }}
          >
            <div
              className="flex items-stretch transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * (CARD_WIDTH + GAP)}px)`,
              }}
            >
              {images.map((img, idx) => (
                <div
                  key={idx}
                  className="flex-shrink-0"
                  style={{ width: CARD_WIDTH, marginRight: GAP }}
                >
                  <div
                    onClick={() => openLightbox(idx)}
                    className="h-full rounded-2xl bg-white overflow-hidden cursor-pointer"
                  >
                    <img
                      src={
                        img.imageUrl.startsWith("http")
                          ? img.imageUrl
                          : `http://localhost:8080${img.imageUrl}`
                      }
                      alt={img.title || "Gallery Image"}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={nextSlide}
            className="absolute -right-10 top-1/2 -translate-y-1/2 z-20 bg-white p-3 rounded-full shadow-md hover:shadow-lg transition"
          >
            <FaChevronRight />
          </button>
        </div>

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

export default GalleryCarousel;
