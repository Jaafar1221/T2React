import React, { useEffect, useState } from 'react';
import ServiceCard from '../components/molecules/ServiceCard';
import LocalSeo from '../components/seo/LocalSeo';
import { Service } from '../types';
import { servicesApi } from '../api/services';

const ServicesPage: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const data = await servicesApi.getAll();
      setServices(data);
    } catch (err) {
      console.error('Failed to load services:', err);
    }
  };

  return (
    <>
      <LocalSeo
        title="Our Services - Professional Tradesman Services"
        description="Browse our comprehensive range of professional tradesman services"
        path="/services"
      />
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-secondary-900 mb-4">Our Services</h1>
        <p className="text-xl text-secondary-600 mb-12">
          Professional solutions tailored to your needs
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </>
  );
};

export default ServicesPage;
