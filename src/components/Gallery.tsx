import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Array of 17 images based on user instructions
  const images = Array.from({ length: 17 }, (_, i) => `/LCGEO-Galeria (${i + 1}).webp`);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    document.body.style.overflow = 'auto';
  }, []);

  const goToNext = useCallback(() => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const goToPrev = useCallback(() => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') goToNext();
      if (e.key === 'ArrowLeft') goToPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, closeLightbox, goToNext, goToPrev]);

  // Simple columns distribution for masonry-like feel
  const renderColumns = () => {
    // We create 4 columns for desktop
    const cols = [[], [], [], []] as string[][];
    images.forEach((img, idx) => {
      cols[idx % 4].push(img);
    });

    return (
      <div className="flex flex-col md:flex-row gap-4">
        {cols.map((colImages, colIndex) => (
          <div key={colIndex} className="flex flex-col gap-4 w-full md:w-1/2 lg:w-1/4">
            {colImages.map((imgSrc) => {
              // Find the original index for the lightbox
              const originalIndex = images.indexOf(imgSrc);
              
              return (
                <div 
                  key={originalIndex}
                  className="relative group overflow-hidden rounded-2xl bg-gray-100 cursor-pointer border border-gray-200"
                  onClick={() => openLightbox(originalIndex)}
                >
                  <img 
                    src={imgSrc} 
                    alt={`Projeto LCGEO ${originalIndex + 1}`} 
                    loading="lazy"
                    className="w-full h-auto object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <ZoomIn className="text-white w-8 h-8 scale-50 group-hover:scale-100 transition-transform duration-500" />
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    );
  };

  return (
    <section className="py-24 bg-[#F5F7FA] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2 bg-[#003F87]/10 text-delrey font-mono text-xs uppercase px-3 py-1 rounded-full border border-delrey/10">
            Galeria de Projetos
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy tracking-tight font-display">
            Precisão em Campo
          </h2>
          <p className="text-darkgray/80 text-base md:text-lg font-light">
            Confira imagens de nossas operações, levantamentos técnicos e projetos de georreferenciamento realizados pela nossa equipe.
          </p>
        </div>

        {/* Masonry-style Grid */}
        {renderColumns()}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button 
              onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
              className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-all z-50 focus:outline-none"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Counter */}
            <div className="absolute top-6 left-6 text-white/70 font-mono text-sm tracking-wider z-50 bg-white/10 px-3 py-1.5 rounded-full">
              {currentImageIndex + 1} / {images.length}
            </div>

            {/* Prev Button */}
            <button
              onClick={(e) => { e.stopPropagation(); goToPrev(); }}
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white bg-black/50 hover:bg-black/80 p-3 rounded-full transition-all z-50 focus:outline-none"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            {/* Image */}
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="relative w-full max-w-5xl max-h-[85vh] px-4 md:px-16 flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={images[currentImageIndex]}
                alt={`Projeto Ampliado ${currentImageIndex + 1}`}
                className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              />
            </motion.div>

            {/* Next Button */}
            <button
              onClick={(e) => { e.stopPropagation(); goToNext(); }}
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white bg-black/50 hover:bg-black/80 p-3 rounded-full transition-all z-50 focus:outline-none"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
