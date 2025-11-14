import apiClient from './client';
import {
  Service,
  ServiceArea,
  Appointment,
  GalleryItem,
  Testimonial,
  BusinessInfo,
  TimeSlot,
  ApiResponse,
} from '../types';

/**
 * API Service Functions
 *
 * All API calls to the Laravel backend.
 */

// Services API
export const servicesApi = {
  getAll: async (): Promise<Service[]> => {
    const response = await apiClient.get<ApiResponse<Service[]>>('/services');
    return response.data.data || [];
  },

  getBySlug: async (slug: string): Promise<Service | null> => {
    const response = await apiClient.get<ApiResponse<Service>>(`/services/${slug}`);
    return response.data.data || null;
  },

  getWithGallery: async (): Promise<Service[]> => {
    const response = await apiClient.get<ApiResponse<Service[]>>('/services/with-gallery');
    return response.data.data || [];
  },

  getWithTestimonials: async (): Promise<Service[]> => {
    const response = await apiClient.get<ApiResponse<Service[]>>('/services/with-testimonials');
    return response.data.data || [];
  },
};

// Service Areas API
export const serviceAreasApi = {
  getAll: async (): Promise<ServiceArea[]> => {
    const response = await apiClient.get<ApiResponse<ServiceArea[]>>('/service-areas');
    return response.data.data || [];
  },

  getBySlug: async (slug: string): Promise<ServiceArea | null> => {
    const response = await apiClient.get<ApiResponse<ServiceArea>>(`/service-areas/${slug}`);
    return response.data.data || null;
  },
};

// Appointments API
export const appointmentsApi = {
  getAvailableSlots: async (date: string, serviceId: number): Promise<TimeSlot[]> => {
    const response = await apiClient.get<ApiResponse<TimeSlot[]>>('/appointments/available-slots', {
      params: { date, service_id: serviceId },
    });
    return response.data.data || [];
  },

  create: async (appointment: Appointment): Promise<Appointment> => {
    const response = await apiClient.post<ApiResponse<Appointment>>('/appointments', appointment);
    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to create appointment');
    }
    return response.data.data!;
  },

  getById: async (id: number): Promise<Appointment | null> => {
    const response = await apiClient.get<ApiResponse<Appointment>>(`/appointments/${id}`);
    return response.data.data || null;
  },
};

// Gallery API
export const galleryApi = {
  getAll: async (params?: { service_id?: number; featured?: boolean }): Promise<GalleryItem[]> => {
    const response = await apiClient.get<ApiResponse<GalleryItem[]>>('/gallery', { params });
    return response.data.data || [];
  },

  getFeatured: async (): Promise<GalleryItem[]> => {
    const response = await apiClient.get<ApiResponse<GalleryItem[]>>('/gallery/featured');
    return response.data.data || [];
  },

  getById: async (id: number): Promise<GalleryItem | null> => {
    const response = await apiClient.get<ApiResponse<GalleryItem>>(`/gallery/${id}`);
    return response.data.data || null;
  },
};

// Testimonials API
export const testimonialsApi = {
  getAll: async (params?: {
    service_id?: number;
    featured?: boolean;
    min_rating?: number;
  }): Promise<Testimonial[]> => {
    const response = await apiClient.get<ApiResponse<Testimonial[]>>('/testimonials', { params });
    return response.data.data || [];
  },

  getFeatured: async (): Promise<Testimonial[]> => {
    const response = await apiClient.get<ApiResponse<Testimonial[]>>('/testimonials/featured');
    return response.data.data || [];
  },

  getById: async (id: number): Promise<Testimonial | null> => {
    const response = await apiClient.get<ApiResponse<Testimonial>>(`/testimonials/${id}`);
    return response.data.data || null;
  },
};

// Business Info API
export const businessApi = {
  getInfo: async (): Promise<BusinessInfo | null> => {
    const response = await apiClient.get<ApiResponse<BusinessInfo>>('/business');
    return response.data.data || null;
  },

  getStructuredData: async (): Promise<any> => {
    const response = await apiClient.get<ApiResponse<any>>('/business/structured-data');
    return response.data.data || null;
  },
};
