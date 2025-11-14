<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ServiceArea;
use Illuminate\Http\JsonResponse;

/**
 * ServiceAreaController
 *
 * Handles API requests for service areas.
 */
class ServiceAreaController extends Controller
{
    /**
     * Display a listing of active service areas.
     */
    public function index(): JsonResponse
    {
        $serviceAreas = ServiceArea::active()
            ->orderBy('city')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $serviceAreas,
        ]);
    }

    /**
     * Display the specified service area by slug.
     */
    public function show(string $slug): JsonResponse
    {
        $serviceArea = ServiceArea::where('slug', $slug)
            ->where('is_active', true)
            ->first();

        if (!$serviceArea) {
            return response()->json([
                'success' => false,
                'message' => 'Service area not found',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $serviceArea,
        ]);
    }
}
