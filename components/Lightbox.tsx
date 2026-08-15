'use client';

import Image from 'next/image';
import { useEffect } from 'react';

interface Photo {
  id: number;
  title: string;
  src: string;
  thumb: string;
}

interface LightboxProps {
  photo: Photo;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function Lightbox({
  photo,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onPrev, onNext]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full h-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-white hover:text-gray-300 transition-colors text-2xl"
          aria-label="Close"
        >
          ✕
        </button>

        {/* Image */}
        <div className="relative w-full h-full flex items-center justify-center bg-black/50 rounded-lg overflow-hidden">
          <Image
            src={photo.src}
            alt={photo.title}
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Title */}
        <div className="mt-4 text-center">
          <h2 className="text-2xl font-semibold text-white">{photo.title}</h2>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mt-6 gap-4">
          <button
            onClick={onPrev}
            className="px-6 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors"
            aria-label="Previous"
          >
            ← Previous
          </button>

          <button
            onClick={onClose}
            className="px-6 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors"
          >
            Close
          </button>

          <button
            onClick={onNext}
            className="px-6 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors"
            aria-label="Next"
          >
            Next →
          </button>
        </div>

        {/* Keyboard hint */}
        <div className="mt-4 text-center text-gray-400 text-sm">
          <p>Use arrow keys to navigate • Press ESC to close</p>
        </div>
      </div>
    </div>
  );
}
