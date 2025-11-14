<?php

use App\Http\Controllers\Api\AppointmentController;
use App\Http\Controllers\Api\BusinessInfoController;
use App\Http\Controllers\Api\GalleryItemController;
use App\Http\Controllers\Api\ServiceAreaController;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\TestimonialController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// Services Routes
Route::prefix('services')->group(function () {
    Route::get('/', [ServiceController::class, 'index']);
    Route::get('/with-gallery', [ServiceController::class, 'withGallery']);
    Route::get('/with-testimonials', [ServiceController::class, 'withTestimonials']);
    Route::get('/{slug}', [ServiceController::class, 'show']);
});

// Service Areas Routes
Route::prefix('service-areas')->group(function () {
    Route::get('/', [ServiceAreaController::class, 'index']);
    Route::get('/{slug}', [ServiceAreaController::class, 'show']);
});

// Appointments Routes
Route::prefix('appointments')->group(function () {
    Route::get('/available-slots', [AppointmentController::class, 'getAvailableSlots']);
    Route::post('/', [AppointmentController::class, 'store']);
    Route::get('/{id}', [AppointmentController::class, 'show']);
});

// Gallery Routes
Route::prefix('gallery')->group(function () {
    Route::get('/', [GalleryItemController::class, 'index']);
    Route::get('/featured', [GalleryItemController::class, 'featured']);
    Route::get('/{id}', [GalleryItemController::class, 'show']);
});

// Testimonials Routes
Route::prefix('testimonials')->group(function () {
    Route::get('/', [TestimonialController::class, 'index']);
    Route::get('/featured', [TestimonialController::class, 'featured']);
    Route::get('/{id}', [TestimonialController::class, 'show']);
});

// Business Info Routes
Route::prefix('business')->group(function () {
    Route::get('/', [BusinessInfoController::class, 'show']);
    Route::get('/structured-data', [BusinessInfoController::class, 'structuredData']);
});
