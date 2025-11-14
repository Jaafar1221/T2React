/**
 * TypeScript type definitions for Tradesman Pro application
 */

export interface Service {
  id: number;
  title: string;
  slug: string;
  short_description: string;
  detailed_content?: string;
  main_image?: string;
  icon?: string;
  base_price?: number;
  duration_minutes?: number;
  is_active: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface ServiceArea {
  id: number;
  name: string;
  slug: string;
  city: string;
  state: string;
  zip_code?: string;
  latitude?: number;
  longitude?: number;
  description?: string;
  map_image?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Appointment {
  id?: number;
  service_id: number;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  customer_address?: string;
  requested_datetime: string;
  status?: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  admin_notes?: string;
  service?: Service;
  created_at?: string;
  updated_at?: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  service_id?: number;
  before_image: string;
  after_image: string;
  description?: string;
  location?: string;
  completion_date?: string;
  display_order: number;
  is_featured: boolean;
  service?: Service;
  created_at: string;
  updated_at: string;
}

export interface Testimonial {
  id: number;
  customer_name: string;
  location?: string;
  rating: number;
  quote: string;
  customer_image?: string;
  service_id?: number;
  is_featured: boolean;
  is_approved: boolean;
  review_date?: string;
  service?: Service;
  created_at: string;
  updated_at: string;
}

export interface BusinessInfo {
  id: number;
  business_name: string;
  tagline?: string;
  description?: string;
  phone: string;
  email: string;
  address_street: string;
  address_city: string;
  address_state: string;
  address_zip: string;
  latitude?: number;
  longitude?: number;
  logo?: string;
  website_url?: string;
  business_hours?: BusinessHours;
  social_media?: SocialMedia;
  license_number?: string;
  years_experience?: number;
  created_at: string;
  updated_at: string;
}

export interface BusinessHours {
  monday?: DayHours;
  tuesday?: DayHours;
  wednesday?: DayHours;
  thursday?: DayHours;
  friday?: DayHours;
  saturday?: DayHours;
  sunday?: DayHours;
}

export interface DayHours {
  open: string | null;
  close: string | null;
}

export interface SocialMedia {
  facebook?: string;
  instagram?: string;
  twitter?: string;
  linkedin?: string;
  youtube?: string;
}

export interface TimeSlot {
  time: string;
  display: string;
  datetime: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
}

export type ThemeVariant = 'bold' | 'trusted' | 'eco';
