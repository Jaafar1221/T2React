<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * ServiceArea Model
 *
 * Represents geographical areas where the business provides services.
 */
class ServiceArea extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'slug',
        'city',
        'state',
        'zip_code',
        'latitude',
        'longitude',
        'description',
        'map_image',
        'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'latitude' => 'decimal:8',
        'longitude' => 'decimal:8',
    ];

    /**
     * Scope to get only active service areas.
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }
}
