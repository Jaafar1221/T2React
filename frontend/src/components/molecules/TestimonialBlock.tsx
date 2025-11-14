import React from 'react';
import { motion } from 'framer-motion';
import { Testimonial } from '../../types';
import StarRating from '../atoms/StarRating';

export interface TestimonialBlockProps {
  testimonial: Testimonial;
  className?: string;
}

/**
 * TestimonialBlock Molecule Component
 *
 * Displays a single testimonial with customer info, rating, and quote.
 */
const TestimonialBlock: React.FC<TestimonialBlockProps> = ({ testimonial, className = '' }) => {
  return (
    <motion.div
      className={`bg-white rounded-xl shadow-md p-6 h-full ${className}`}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-center mb-4">
        {testimonial.customer_image ? (
          <img
            src={testimonial.customer_image}
            alt={testimonial.customer_name}
            className="w-12 h-12 rounded-full object-cover mr-4"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-primary-500 flex items-center justify-center text-white font-bold text-lg mr-4">
            {testimonial.customer_name.charAt(0)}
          </div>
        )}
        <div>
          <h4 className="font-semibold text-secondary-900">{testimonial.customer_name}</h4>
          {testimonial.location && (
            <p className="text-sm text-secondary-500">{testimonial.location}</p>
          )}
        </div>
      </div>
      <StarRating rating={testimonial.rating} size="md" className="mb-3" />
      <p className="text-secondary-700 italic">"{testimonial.quote}"</p>
      {testimonial.service && (
        <p className="text-sm text-primary-600 mt-3 font-medium">{testimonial.service.title}</p>
      )}
    </motion.div>
  );
};

export default TestimonialBlock;
