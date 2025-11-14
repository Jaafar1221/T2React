<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * Testimonial Model
 *
 * Represents a customer testimonial/review.
 */
class Testimonial extends Model
{
    use HasFactory;

    protected $fillable = [
        'customer_name',
        'location',
        'rating',
        'quote',
        'customer_image',
        'service_id',
        'is_featured',
        'is_approved',
        'review_date',
    ];

    protected $casts = [
        'rating' => 'integer',
        'is_featured' => 'boolean',
        'is_approved' => 'boolean',
        'review_date' => 'date',
    ];

    /**
     * Get the service associated with this testimonial.
     */
    public function service(): BelongsTo
    {
        return $this->belongsTo(Service::class);
    }

    /**
     * Scope to get featured testimonials.
     */
    public function scopeFeatured($query)
    {
        return $query->where('is_featured', true);
    }

    /**
     * Scope to get approved testimonials.
     */
    public function scopeApproved($query)
    {
        return $query->where('is_approved', true);
    }

    /**
     * Scope to get testimonials with high ratings (4-5 stars).
     */
    public function scopeHighRated($query)
    {
        return $query->where('rating', '>=', 4);
    }
}
