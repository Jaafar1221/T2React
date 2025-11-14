import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../components/atoms/Button';
import ServiceCard from '../components/molecules/ServiceCard';
import TestimonialSlider from '../components/organisms/TestimonialSlider';
import LocalSeo from '../components/seo/LocalSeo';
import { Service, BusinessInfo, GalleryItem } from '../types';
import { servicesApi, galleryApi } from '../api/services';
import BeforeAfterSlider from '../components/organisms/BeforeAfterSlider';

export interface HomePageProps {
  businessInfo: BusinessInfo | null;
}

/**
 * HomePage Component
 *
 * Main landing page with hero, services, gallery preview, and testimonials.
 */
const HomePage: React.FC<HomePageProps> = ({ businessInfo }) => {
  const [services, setServices] = useState<Service[]>([]);
  const [featuredGallery, setFeaturedGallery] = useState<GalleryItem[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [servicesData, galleryData] = await Promise.all([
        servicesApi.getAll(),
        galleryApi.getFeatured(),
      ]);
      setServices(servicesData.slice(0, 4));
      setFeaturedGallery(galleryData.slice(0, 3));
    } catch (err) {
      console.error('Failed to load data:', err);
    }
  };

  return (
    <>
      <LocalSeo
        title={`${businessInfo?.business_name || 'Tradesman Pro'} - ${businessInfo?.tagline || 'Professional Services'}`}
        description={businessInfo?.description || 'Expert tradesman services for your home and business'}
        path="/"
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-500 to-secondary-800 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <motion.h1
              className="text-5xl md:text-6xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {businessInfo?.business_name || 'Expert Tradesman Services'}
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl mb-8 text-primary-50"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {businessInfo?.tagline || 'Professional, Reliable, Expert'}
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Button variant="primary" size="lg" onClick={() => (window.location.href = '/book')}>
                Book Appointment
              </Button>
              <Button variant="outline" size="lg" onClick={() => (window.location.href = '/services')}>
                View Services
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-secondary-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-secondary-900 mb-4">Our Services</h2>
            <p className="text-xl text-secondary-600">Professional solutions for all your needs</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Gallery Section */}
      {featuredGallery.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-secondary-900 mb-4">Our Work</h2>
              <p className="text-xl text-secondary-600">See the difference we make</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredGallery.map((item) => (
                <BeforeAfterSlider key={item.id} galleryItem={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials Section */}
      <section className="py-16 bg-secondary-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-secondary-900 mb-4">What Our Clients Say</h2>
            <p className="text-xl text-secondary-600">Trusted by hundreds of satisfied customers</p>
          </div>
          <TestimonialSlider featuredOnly />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8">Book your appointment today and experience professional service</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {businessInfo?.phone && (
              <a
                href={`tel:${businessInfo.phone}`}
                className="bg-white text-primary-600 hover:bg-primary-50 font-semibold py-4 px-8 rounded-lg transition-colors text-lg"
              >
                Call {businessInfo.phone}
              </a>
            )}
            <Button variant="secondary" size="lg" onClick={() => (window.location.href = '/book')}>
              Book Online
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
