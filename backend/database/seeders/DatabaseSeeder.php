<?php

namespace Database\Seeders;

use App\Models\Appointment;
use App\Models\BusinessInfo;
use App\Models\GalleryItem;
use App\Models\Service;
use App\Models\ServiceArea;
use App\Models\Testimonial;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create Business Info (Singleton)
        BusinessInfo::create([
            'business_name' => 'Elite Trades Pro',
            'tagline' => 'Professional Tradesman Services You Can Trust',
            'description' => 'With over 15 years of experience, we provide top-quality plumbing, electrical, and HVAC services to residential and commercial clients.',
            'phone' => '555-123-4567',
            'email' => 'info@elitetradespro.com',
            'address_street' => '123 Main Street',
            'address_city' => 'Springfield',
            'address_state' => 'IL',
            'address_zip' => '62701',
            'latitude' => 39.7817,
            'longitude' => -89.6501,
            'website_url' => 'https://elitetradespro.com',
            'business_hours' => [
                'monday' => ['open' => '08:00', 'close' => '17:00'],
                'tuesday' => ['open' => '08:00', 'close' => '17:00'],
                'wednesday' => ['open' => '08:00', 'close' => '17:00'],
                'thursday' => ['open' => '08:00', 'close' => '17:00'],
                'friday' => ['open' => '08:00', 'close' => '17:00'],
                'saturday' => ['open' => '09:00', 'close' => '14:00'],
                'sunday' => ['open' => null, 'close' => null],
            ],
            'social_media' => [
                'facebook' => 'https://facebook.com/elitetradespro',
                'instagram' => 'https://instagram.com/elitetradespro',
            ],
            'license_number' => 'LIC-12345678',
            'years_experience' => 15,
        ]);

        // Create Services
        $plumbing = Service::create([
            'title' => 'Plumbing Services',
            'slug' => 'plumbing',
            'short_description' => 'Expert plumbing repairs, installations, and maintenance for residential and commercial properties.',
            'detailed_content' => 'Our certified plumbers handle everything from leaky faucets to complete pipe replacements. We offer 24/7 emergency services and always use high-quality materials.',
            'base_price' => 89.99,
            'duration_minutes' => 60,
            'is_active' => true,
            'display_order' => 1,
        ]);

        $electrical = Service::create([
            'title' => 'Electrical Services',
            'slug' => 'electrical',
            'short_description' => 'Licensed electricians for all your electrical needs, from repairs to complete rewiring.',
            'detailed_content' => 'Safety is our priority. Our licensed electricians provide top-notch electrical services including panel upgrades, outlet installation, and troubleshooting.',
            'base_price' => 99.99,
            'duration_minutes' => 90,
            'is_active' => true,
            'display_order' => 2,
        ]);

        $hvac = Service::create([
            'title' => 'HVAC Services',
            'slug' => 'hvac',
            'short_description' => 'Heating and cooling installation, repair, and maintenance services.',
            'detailed_content' => 'Stay comfortable year-round with our comprehensive HVAC services. We work with all major brands and offer preventative maintenance plans.',
            'base_price' => 129.99,
            'duration_minutes' => 120,
            'is_active' => true,
            'display_order' => 3,
        ]);

        $carpentry = Service::create([
            'title' => 'Carpentry Services',
            'slug' => 'carpentry',
            'short_description' => 'Custom carpentry and woodworking for home improvements and repairs.',
            'detailed_content' => 'From custom cabinets to deck building, our skilled carpenters bring your vision to life with precision and craftsmanship.',
            'base_price' => 79.99,
            'duration_minutes' => 60,
            'is_active' => true,
            'display_order' => 4,
        ]);

        // Create Service Areas
        ServiceArea::create([
            'name' => 'Downtown Springfield',
            'slug' => 'downtown-springfield',
            'city' => 'Springfield',
            'state' => 'IL',
            'zip_code' => '62701',
            'description' => 'Serving the heart of Springfield with fast, reliable service.',
            'is_active' => true,
        ]);

        ServiceArea::create([
            'name' => 'West Springfield',
            'slug' => 'west-springfield',
            'city' => 'Springfield',
            'state' => 'IL',
            'zip_code' => '62704',
            'description' => 'Quality tradesman services for West Springfield residents.',
            'is_active' => true,
        ]);

        ServiceArea::create([
            'name' => 'Sangamon County',
            'slug' => 'sangamon-county',
            'city' => 'Springfield',
            'state' => 'IL',
            'description' => 'We proudly serve all of Sangamon County.',
            'is_active' => true,
        ]);

        // Create Gallery Items
        GalleryItem::create([
            'title' => 'Kitchen Plumbing Renovation',
            'service_id' => $plumbing->id,
            'before_image' => '/images/gallery/kitchen-before.jpg',
            'after_image' => '/images/gallery/kitchen-after.jpg',
            'description' => 'Complete kitchen plumbing upgrade with new fixtures and pipes.',
            'location' => 'Springfield, IL',
            'completion_date' => now()->subDays(30),
            'display_order' => 1,
            'is_featured' => true,
        ]);

        GalleryItem::create([
            'title' => 'Electrical Panel Upgrade',
            'service_id' => $electrical->id,
            'before_image' => '/images/gallery/panel-before.jpg',
            'after_image' => '/images/gallery/panel-after.jpg',
            'description' => '200A panel upgrade for improved safety and capacity.',
            'location' => 'Springfield, IL',
            'completion_date' => now()->subDays(45),
            'display_order' => 2,
            'is_featured' => true,
        ]);

        GalleryItem::create([
            'title' => 'HVAC Installation',
            'service_id' => $hvac->id,
            'before_image' => '/images/gallery/hvac-before.jpg',
            'after_image' => '/images/gallery/hvac-after.jpg',
            'description' => 'New high-efficiency HVAC system installation.',
            'location' => 'Springfield, IL',
            'completion_date' => now()->subDays(15),
            'display_order' => 3,
            'is_featured' => true,
        ]);

        GalleryItem::create([
            'title' => 'Custom Deck Build',
            'service_id' => $carpentry->id,
            'before_image' => '/images/gallery/deck-before.jpg',
            'after_image' => '/images/gallery/deck-after.jpg',
            'description' => 'Beautiful custom cedar deck with built-in seating.',
            'location' => 'Springfield, IL',
            'completion_date' => now()->subDays(60),
            'display_order' => 4,
            'is_featured' => true,
        ]);

        // Create Testimonials
        Testimonial::create([
            'customer_name' => 'John Smith',
            'location' => 'Springfield, IL',
            'rating' => 5,
            'quote' => 'Outstanding service! They fixed our plumbing issue quickly and professionally. Highly recommend!',
            'service_id' => $plumbing->id,
            'is_featured' => true,
            'is_approved' => true,
            'review_date' => now()->subDays(10),
        ]);

        Testimonial::create([
            'customer_name' => 'Sarah Johnson',
            'location' => 'Springfield, IL',
            'rating' => 5,
            'quote' => 'The electrician was knowledgeable and efficient. Our panel upgrade was done perfectly and ahead of schedule.',
            'service_id' => $electrical->id,
            'is_featured' => true,
            'is_approved' => true,
            'review_date' => now()->subDays(20),
        ]);

        Testimonial::create([
            'customer_name' => 'Mike Williams',
            'location' => 'Springfield, IL',
            'rating' => 5,
            'quote' => 'Best HVAC company in town! Our new system works great and the installation was clean and professional.',
            'service_id' => $hvac->id,
            'is_featured' => true,
            'is_approved' => true,
            'review_date' => now()->subDays(5),
        ]);

        Testimonial::create([
            'customer_name' => 'Emily Davis',
            'location' => 'West Springfield, IL',
            'rating' => 5,
            'quote' => 'The carpenter did an amazing job on our custom deck. It\'s exactly what we wanted and more!',
            'service_id' => $carpentry->id,
            'is_featured' => true,
            'is_approved' => true,
            'review_date' => now()->subDays(15),
        ]);

        Testimonial::create([
            'customer_name' => 'Robert Brown',
            'location' => 'Springfield, IL',
            'rating' => 5,
            'quote' => 'Professional, punctual, and reasonably priced. Will definitely use them again!',
            'service_id' => $plumbing->id,
            'is_featured' => false,
            'is_approved' => true,
            'review_date' => now()->subDays(25),
        ]);

        // Create sample appointments
        Appointment::create([
            'service_id' => $plumbing->id,
            'customer_name' => 'Jane Anderson',
            'customer_email' => 'jane@example.com',
            'customer_phone' => '555-987-6543',
            'customer_address' => '456 Oak Street, Springfield, IL 62702',
            'requested_datetime' => now()->addDays(3)->setTime(10, 0),
            'status' => 'confirmed',
            'notes' => 'Leaking kitchen faucet needs repair',
        ]);

        Appointment::create([
            'service_id' => $electrical->id,
            'customer_name' => 'Tom Wilson',
            'customer_email' => 'tom@example.com',
            'customer_phone' => '555-456-7890',
            'customer_address' => '789 Elm Street, Springfield, IL 62703',
            'requested_datetime' => now()->addDays(5)->setTime(14, 0),
            'status' => 'pending',
            'notes' => 'Need additional outlets installed in home office',
        ]);
    }
}
