import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import TestimonialBlock from '../molecules/TestimonialBlock';
import { Testimonial } from '../../types';
import { testimonialsApi } from '../../api/services';

export interface TestimonialSliderProps {
  featuredOnly?: boolean;
  className?: string;
}

/**
 * TestimonialSlider Organism Component
 *
 * Carousel of testimonials using Swiper.
 */
const TestimonialSlider: React.FC<TestimonialSliderProps> = ({ featuredOnly = true, className = '' }) => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTestimonials();
  }, []);

  const loadTestimonials = async () => {
    try {
      const data = featuredOnly ? await testimonialsApi.getFeatured() : await testimonialsApi.getAll();
      setTestimonials(data);
    } catch (err) {
      console.error('Failed to load testimonials:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading testimonials...</div>;
  }

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <div className={className}>
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        spaceBetween={30}
        slidesPerView={1}
        pagination={{ clickable: true }}
        navigation
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="pb-12"
      >
        {testimonials.map((testimonial) => (
          <SwiperSlide key={testimonial.id}>
            <TestimonialBlock testimonial={testimonial} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TestimonialSlider;
