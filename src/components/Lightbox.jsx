import React, { useEffect, useState, useCallback } from "react";

const Lightbox = ({ images = [], startIndex = 0, onClose, onJumpTo }) => {
  const [index, setIndex] = useState(Math.min(Math.max(0, startIndex), Math.max(0, images.length - 1)));
  const current = images[index];

  // Lock background scroll while lightbox open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Keyboard navigation
  const handleKey = useCallback(
    (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") setIndex((i) => Math.max(0, i - 1));
      if (e.key === "ArrowRight") setIndex((i) => Math.min(images.length - 1, i + 1));
    },
    [images.length, onClose]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  useEffect(() => {
    if (onJumpTo) onJumpTo(index);
  }, [index, onJumpTo]);

  if (!current) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4"
      aria-modal="true"
      role="dialog"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />

      {/* Lightbox content */}
      <div className="relative z-10 max-w-[95%] max-h-[95%] w-full flex flex-col items-center">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 text-2xl p-2 rounded-full bg-black/30 hover:bg-black/50 text-white"
          aria-label="Close"
        >
          ✕
        </button>

        {/* Prev */}
        <button
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white text-2xl disabled:opacity-30"
          aria-label="Previous"
        >
          ‹
        </button>

        {/* Next */}
        <button
          onClick={() => setIndex((i) => Math.min(images.length - 1, i + 1))}
          disabled={index === images.length - 1}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white text-2xl disabled:opacity-30"
          aria-label="Next"
        >
          ›
        </button>

        {/* Image */}
        <div className="w-full h-full flex items-center justify-center">
          <img
            src={current.imageUrl}
            alt={current.title || "Lightbox image"}
            className="max-h-[80vh] max-w-full object-contain rounded-md shadow-lg"
            draggable={false}
          />
        </div>

        {/* Caption & thumbnails */}
        <div className="mt-4 w-full max-w-3xl text-center text-white">
          <div className="text-lg font-semibold">{current.title}</div>
          {current.description && <div className="text-sm text-gray-200 mt-1">{current.description}</div>}

          {/* thumbnails */}
          <div className="mt-4 flex items-center justify-center gap-2 overflow-x-auto py-2 px-1">
            {images.map((img, i) => (
              <button
                key={img.id ?? i}
                onClick={() => setIndex(i)}
                className={`w-16 h-16 rounded-md overflow-hidden flex-shrink-0 border-2 ${
                  i === index ? "border-blue-400" : "border-transparent"
                }`}
                aria-label={`Jump to image ${i + 1}`}
              >
                <img src={img.imageUrl} alt={img.title || ""} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Lightbox;
