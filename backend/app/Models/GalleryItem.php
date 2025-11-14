<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * GalleryItem Model
 *
 * Represents a before/after photo gallery item showcasing completed work.
 */
class GalleryItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'service_id',
        'before_image',
        'after_image',
        'description',
        'location',
        'completion_date',
        'display_order',
        'is_featured',
    ];

    protected $casts = [
        'completion_date' => 'date',
        'is_featured' => 'boolean',
        'display_order' => 'integer',
    ];

    /**
     * Get the service associated with this gallery item.
     */
    public function service(): BelongsTo
    {
        return $this->belongsTo(Service::class);
    }

    /**
     * Scope to get featured gallery items.
     */
    public function scopeFeatured($query)
    {
        return $query->where('is_featured', true);
    }

    /**
     * Scope to order by display order.
     */
    public function scopeOrdered($query)
    {
        return $query->orderBy('display_order')->orderBy('created_at', 'desc');
    }
}
