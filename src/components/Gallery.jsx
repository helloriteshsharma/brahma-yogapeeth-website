import React, { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Lightbox from "../components/Lightbox";
import { getGalleryImages } from "../api/api";

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [filteredImages, setFilteredImages] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);
  const IMAGES_PER_PAGE = 9;

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // ================= FETCH GALLERY =================
  useEffect(() => {
    let mounted = true;

    const fetchGallery = async () => {
      setLoading(true);
      try {
        const res = await getGalleryImages();
        if (!mounted) return;

        const data = Array.isArray(res.data) ? res.data : [];

        setImages(data);
        setFilteredImages(data);

        const uniqueCategories = [
          "All",
          ...Array.from(
            new Set(data.map((img) => img.category).filter(Boolean))
          ),
        ];
        setCategories(uniqueCategories);
      } catch (error) {
        console.error("Failed to load gallery:", error);
        if (mounted) {
          setImages([]);
          setFilteredImages([]);
        }
      } finally {
        mounted && setLoading(false);
      }
    };

    fetchGallery();
    return () => (mounted = false);
  }, []);

  // ================= FILTER =================
  const handleFilter = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);

    if (category === "All") {
      setFilteredImages(images);
    } else {
      setFilteredImages(images.filter((img) => img.category === category));
    }
  };

  // ================= PAGINATION =================
  const totalPages = Math.max(
    1,
    Math.ceil(filteredImages.length / IMAGES_PER_PAGE)
  );

  const startIndex = (currentPage - 1) * IMAGES_PER_PAGE;
  const currentImages = filteredImages.slice(
    startIndex,
    startIndex + IMAGES_PER_PAGE
  );

  const goToPage = (page) => {
    setCurrentPage(Math.min(Math.max(1, page), totalPages));
  };

  // ================= LIGHTBOX =================
  const openLightbox = (index) => {
    setLightboxIndex(startIndex + index);
    setLightboxOpen(true);
  };

  // Scroll top on page or filter change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage, selectedCategory]);

  return (
    <section
      className="w-full min-h-screen flex flex-col px-6 md:px-16 pt-28
      bg-gradient-to-r from-blue-50 via-white to-blue-100 text-gray-900"
    >
      {/* ================= TITLE ================= */}
      <h1 className="text-3xl md:text-4xl font-bold text-center text-blue-600 mb-6">
        Explore moments captured from our yoga community
      </h1>

      {/* ================= CATEGORY FILTER ================= */}
      <div className="flex justify-center flex-wrap gap-3 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleFilter(cat)}
            className={`px-4 py-2 rounded-full font-medium shadow-md transition
              ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg"
                  : "bg-white hover:bg-blue-100 text-gray-900"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ================= IMAGE GRID ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 flex-1 mb-8">
        {loading
          ? Array.from({ length: IMAGES_PER_PAGE }).map((_, i) => (
              <div
                key={i}
                className="relative w-full aspect-[4/3] rounded-lg bg-gray-200 animate-pulse"
              />
            ))
          : currentImages.map((img, idx) => (
              <button
                key={img.id ?? idx}
                onClick={() => openLightbox(idx)}
                className="relative w-full aspect-[4/3] overflow-hidden rounded-lg
                shadow-md transition-transform duration-300
                hover:shadow-xl hover:-translate-y-1"
              >
                <img
                  src={img.imageUrl}
                  alt={img.title || "Gallery image"}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover
                  transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10" />
              </button>
            ))}
      </div>

      {/* ================= PAGINATION ================= */}
      {!loading && filteredImages.length > IMAGES_PER_PAGE && (
        <div className="flex justify-center items-center gap-4 mb-8">
          <button
            onClick={() => currentPage > 1 && goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-3 rounded-full bg-gray-800 text-white
              hover:bg-gray-700 disabled:opacity-40"
          >
            <FaChevronLeft size={18} />
          </button>

          <span className="font-medium">
            Page {currentPage} / {totalPages}
          </span>

          <button
            onClick={() => currentPage < totalPages && goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="p-3 rounded-full bg-gray-800 text-white
              hover:bg-gray-700 disabled:opacity-40"
          >
            <FaChevronRight size={18} />
          </button>
        </div>
      )}

      {/* ================= LIGHTBOX ================= */}
      {lightboxOpen && (
        <Lightbox
          images={filteredImages}
          startIndex={lightboxIndex}
          onClose={() => setLightboxOpen(false)}
          onJumpTo={(index) => setLightboxIndex(index)}
        />
      )}
    </section>
  );
};

export default Gallery;
