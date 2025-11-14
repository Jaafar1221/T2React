<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BusinessInfo;
use Illuminate\Http\JsonResponse;

/**
 * BusinessInfoController
 *
 * Handles API requests for business information (singleton).
 */
class BusinessInfoController extends Controller
{
    /**
     * Display the business information.
     */
    public function show(): JsonResponse
    {
        $businessInfo = BusinessInfo::getInfo();

        return response()->json([
            'success' => true,
            'data' => $businessInfo,
        ]);
    }

    /**
     * Get structured data for SEO (JSON-LD format).
     */
    public function structuredData(): JsonResponse
    {
        $business = BusinessInfo::getInfo();

        if (!$business->id) {
            return response()->json([
                'success' => false,
                'message' => 'Business information not configured',
            ], 404);
        }

        $structuredData = [
            '@context' => 'https://schema.org',
            '@type' => 'LocalBusiness',
            'name' => $business->business_name,
            'description' => $business->description,
            'telephone' => $business->phone,
            'email' => $business->email,
            'url' => $business->website_url,
            'logo' => $business->logo ? url($business->logo) : null,
            'address' => [
                '@type' => 'PostalAddress',
                'streetAddress' => $business->address_street,
                'addressLocality' => $business->address_city,
                'addressRegion' => $business->address_state,
                'postalCode' => $business->address_zip,
                'addressCountry' => 'US',
            ],
        ];

        // Add geo coordinates if available
        if ($business->latitude && $business->longitude) {
            $structuredData['geo'] = [
                '@type' => 'GeoCoordinates',
                'latitude' => $business->latitude,
                'longitude' => $business->longitude,
            ];
        }

        // Add opening hours if available
        if ($business->business_hours) {
            $structuredData['openingHoursSpecification'] = $this->formatOpeningHours($business->business_hours);
        }

        return response()->json([
            'success' => true,
            'data' => $structuredData,
        ]);
    }

    /**
     * Format opening hours for JSON-LD.
     */
    private function formatOpeningHours(array $hours): array
    {
        $formatted = [];

        foreach ($hours as $day => $time) {
            if (!empty($time['open']) && !empty($time['close'])) {
                $formatted[] = [
                    '@type' => 'OpeningHoursSpecification',
                    'dayOfWeek' => ucfirst($day),
                    'opens' => $time['open'],
                    'closes' => $time['close'],
                ];
            }
        }

        return $formatted;
    }
}
