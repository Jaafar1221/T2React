<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\GalleryItem;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * GalleryItemController
 *
 * Handles API requests for gallery items (before/after photos).
 */
class GalleryItemController extends Controller
{
    /**
     * Display a listing of gallery items.
     */
    public function index(Request $request): JsonResponse
    {
        $query = GalleryItem::with('service')->ordered();

        // Filter by service if provided
        if ($request->has('service_id')) {
            $query->where('service_id', $request->service_id);
        }

        // Filter featured items if requested
        if ($request->has('featured') && $request->featured) {
            $query->featured();
        }

        $galleryItems = $query->get();

        return response()->json([
            'success' => true,
            'data' => $galleryItems,
        ]);
    }

    /**
     * Get featured gallery items for homepage.
     */
    public function featured(): JsonResponse
    {
        $galleryItems = GalleryItem::with('service')
            ->featured()
            ->ordered()
            ->limit(6)
            ->get();

        return response()->json([
            'success' => true,
            'data' => $galleryItems,
        ]);
    }

    /**
     * Display the specified gallery item.
     */
    public function show(string $id): JsonResponse
    {
        $galleryItem = GalleryItem::with('service')->find($id);

        if (!$galleryItem) {
            return response()->json([
                'success' => false,
                'message' => 'Gallery item not found',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $galleryItem,
        ]);
    }
}
