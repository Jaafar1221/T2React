<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * ServiceController
 *
 * Handles API requests for services.
 */
class ServiceController extends Controller
{
    /**
     * Display a listing of active services.
     */
    public function index(): JsonResponse
    {
        $services = Service::active()
            ->ordered()
            ->get();

        return response()->json([
            'success' => true,
            'data' => $services,
        ]);
    }

    /**
     * Display the specified service by slug.
     */
    public function show(string $slug): JsonResponse
    {
        $service = Service::where('slug', $slug)
            ->where('is_active', true)
            ->first();

        if (!$service) {
            return response()->json([
                'success' => false,
                'message' => 'Service not found',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $service,
        ]);
    }

    /**
     * Get services with their related gallery items.
     */
    public function withGallery(): JsonResponse
    {
        $services = Service::active()
            ->ordered()
            ->with('galleryItems')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $services,
        ]);
    }

    /**
     * Get services with their testimonials.
     */
    public function withTestimonials(): JsonResponse
    {
        $services = Service::active()
            ->ordered()
            ->with(['testimonials' => function ($query) {
                $query->approved()->orderBy('created_at', 'desc');
            }])
            ->get();

        return response()->json([
            'success' => true,
            'data' => $services,
        ]);
    }
}
