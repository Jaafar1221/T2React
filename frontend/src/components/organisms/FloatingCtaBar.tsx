import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../atoms/Button';

export interface FloatingCtaBarProps {
  phone: string;
}

/**
 * FloatingCtaBar Organism Component
 *
 * Sticky mobile CTA bar with call and book buttons.
 * Only visible on mobile viewports.
 */
const FloatingCtaBar: React.FC<FloatingCtaBarProps> = ({ phone }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsVisible(currentScrollY < lastScrollY || currentScrollY < 100);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white shadow-lg border-t border-secondary-200"
        >
          <div className="container mx-auto px-4 py-3">
            <div className="flex gap-3">
              <a
                href={`tel:${phone}`}
                className="flex-1 bg-secondary-700 hover:bg-secondary-800 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Call Now
              </a>
              <Button
                variant="primary"
                size="md"
                className="flex-1"
                onClick={() => (window.location.href = '/book')}
              >
                Book Online
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FloatingCtaBar;
