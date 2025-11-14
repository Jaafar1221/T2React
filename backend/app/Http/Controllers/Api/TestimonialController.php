<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Testimonial;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * TestimonialController
 *
 * Handles API requests for customer testimonials.
 */
class TestimonialController extends Controller
{
    /**
     * Display a listing of approved testimonials.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Testimonial::with('service')
            ->approved()
            ->orderBy('created_at', 'desc');

        // Filter by service if provided
        if ($request->has('service_id')) {
            $query->where('service_id', $request->service_id);
        }

        // Filter featured items if requested
        if ($request->has('featured') && $request->featured) {
            $query->featured();
        }

        // Filter by minimum rating
        if ($request->has('min_rating')) {
            $query->where('rating', '>=', $request->min_rating);
        }

        $testimonials = $query->get();

        return response()->json([
            'success' => true,
            'data' => $testimonials,
        ]);
    }

    /**
     * Get featured testimonials for homepage.
     */
    public function featured(): JsonResponse
    {
        $testimonials = Testimonial::with('service')
            ->approved()
            ->featured()
            ->highRated()
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        return response()->json([
            'success' => true,
            'data' => $testimonials,
        ]);
    }

    /**
     * Display the specified testimonial.
     */
    public function show(string $id): JsonResponse
    {
        $testimonial = Testimonial::with('service')
            ->approved()
            ->find($id);

        if (!$testimonial) {
            return response()->json([
                'success' => false,
                'message' => 'Testimonial not found',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $testimonial,
        ]);
    }
}
