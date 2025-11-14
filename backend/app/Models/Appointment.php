<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * Appointment Model
 *
 * Represents a customer appointment booking.
 */
class Appointment extends Model
{
    use HasFactory;

    protected $fillable = [
        'service_id',
        'customer_name',
        'customer_email',
        'customer_phone',
        'customer_address',
        'requested_datetime',
        'status',
        'notes',
        'admin_notes',
    ];

    protected $casts = [
        'requested_datetime' => 'datetime',
    ];

    /**
     * Get the service associated with this appointment.
     */
    public function service(): BelongsTo
    {
        return $this->belongsTo(Service::class);
    }

    /**
     * Scope to get pending appointments.
     */
    public function scopePending($query)
    {
        return $query->where('status', 'pending');
    }

    /**
     * Scope to get confirmed appointments.
     */
    public function scopeConfirmed($query)
    {
        return $query->where('status', 'confirmed');
    }

    /**
     * Scope to get upcoming appointments (future dated).
     */
    public function scopeUpcoming($query)
    {
        return $query->where('requested_datetime', '>=', now());
    }
}
