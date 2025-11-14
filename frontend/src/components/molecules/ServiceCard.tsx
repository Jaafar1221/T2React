import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Service } from '../../types';
import Button from '../atoms/Button';

export interface ServiceCardProps {
  service: Service;
  className?: string;
}

/**
 * ServiceCard Molecule Component
 *
 * Displays a service as a card with title, description, price, and CTA.
 */
const ServiceCard: React.FC<ServiceCardProps> = ({ service, className = '' }) => {
  return (
    <motion.div
      className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 ${className}`}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      {service.main_image && (
        <div className="h-48 overflow-hidden">
          <img
            src={service.main_image}
            alt={service.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xl font-bold text-secondary-900">{service.title}</h3>
          {service.base_price && (
            <span className="text-lg font-semibold text-primary-600">
              ${service.base_price}
            </span>
          )}
        </div>
        <p className="text-secondary-600 mb-4 line-clamp-3">{service.short_description}</p>
        {service.duration_minutes && (
          <p className="text-sm text-secondary-500 mb-4">
            <svg
              className="inline w-4 h-4 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            {service.duration_minutes} minutes
          </p>
        )}
        <div className="flex gap-3">
          <Button
            variant="primary"
            size="sm"
            fullWidth
            onClick={() => (window.location.href = `/services/${service.slug}`)}
          >
            Learn More
          </Button>
          <Button
            variant="outline"
            size="sm"
            fullWidth
            onClick={() => (window.location.href = `/book?service=${service.id}`)}
          >
            Book Now
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
