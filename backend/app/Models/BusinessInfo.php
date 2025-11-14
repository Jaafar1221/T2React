<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * BusinessInfo Model
 *
 * Singleton model that stores business information for SEO, contact, and branding.
 * There should only be one record in this table.
 */
class BusinessInfo extends Model
{
    use HasFactory;

    protected $table = 'business_info';

    protected $fillable = [
        'business_name',
        'tagline',
        'description',
        'phone',
        'email',
        'address_street',
        'address_city',
        'address_state',
        'address_zip',
        'latitude',
        'longitude',
        'logo',
        'website_url',
        'business_hours',
        'social_media',
        'license_number',
        'years_experience',
    ];

    protected $casts = [
        'business_hours' => 'array',
        'social_media' => 'array',
        'latitude' => 'decimal:8',
        'longitude' => 'decimal:8',
        'years_experience' => 'integer',
    ];

    /**
     * Get the singleton business info record.
     */
    public static function getInfo()
    {
        return self::first() ?? new self();
    }

    /**
     * Get formatted full address.
     */
    public function getFullAddressAttribute(): string
    {
        return "{$this->address_street}, {$this->address_city}, {$this->address_state} {$this->address_zip}";
    }

    /**
     * Get formatted phone number for display.
     */
    public function getFormattedPhoneAttribute(): string
    {
        // Format: (555) 123-4567
        $cleaned = preg_replace('/\D/', '', $this->phone);
        if (strlen($cleaned) === 10) {
            return sprintf('(%s) %s-%s',
                substr($cleaned, 0, 3),
                substr($cleaned, 3, 3),
                substr($cleaned, 6)
            );
        }
        return $this->phone;
    }
}
