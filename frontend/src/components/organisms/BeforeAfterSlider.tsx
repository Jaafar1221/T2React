import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GalleryItem } from '../../types';

export interface BeforeAfterSliderProps {
  galleryItem: GalleryItem;
  className?: string;
}

/**
 * BeforeAfterSlider Organism Component
 *
 * Interactive slider to compare before/after images.
 */
const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ galleryItem, className = '' }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging && e.type !== 'click') return;

    const container = e.currentTarget;
    const rect = container.getBoundingClientRect();
    let x: number;

    if ('touches' in e) {
      x = e.touches[0].clientX - rect.left;
    } else {
      x = e.clientX - rect.left;
    }

    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  return (
    <div className={`relative overflow-hidden rounded-lg ${className}`}>
      {/* Container */}
      <div
        className="relative w-full aspect-[4/3] select-none cursor-ew-resize"
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={handleMove}
        onTouchStart={() => setIsDragging(true)}
        onTouchEnd={() => setIsDragging(false)}
        onTouchMove={handleMove}
        onClick={handleMove}
      >
        {/* After Image (Background) */}
        <img
          src={galleryItem.after_image}
          alt={`${galleryItem.title} - After`}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Before Image (Clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img
            src={galleryItem.before_image}
            alt={`${galleryItem.title} - Before`}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Slider Handle */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
        >
          <motion.div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg className="w-6 h-6 text-secondary-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
            </svg>
          </motion.div>
        </div>

        {/* Labels */}
        <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded text-sm font-semibold">
          BEFORE
        </div>
        <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded text-sm font-semibold">
          AFTER
        </div>
      </div>

      {/* Info */}
      <div className="mt-4">
        <h3 className="text-xl font-bold text-secondary-900">{galleryItem.title}</h3>
        {galleryItem.description && (
          <p className="text-secondary-600 mt-2">{galleryItem.description}</p>
        )}
        <div className="flex items-center gap-4 mt-2 text-sm text-secondary-500">
          {galleryItem.location && (
            <span className="flex items-center">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              {galleryItem.location}
            </span>
          )}
          {galleryItem.service && (
            <span className="font-medium text-primary-600">{galleryItem.service.title}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default BeforeAfterSlider;
