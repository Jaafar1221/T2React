<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Models\Service;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Carbon\Carbon;

/**
 * AppointmentController
 *
 * Handles API requests for appointment bookings.
 */
class AppointmentController extends Controller
{
    /**
     * Get available time slots for a specific date and service.
     */
    public function getAvailableSlots(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'date' => 'required|date|after_or_equal:today',
            'service_id' => 'required|exists:services,id',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors(),
            ], 422);
        }

        $date = Carbon::parse($request->date);
        $serviceId = $request->service_id;

        // Get service duration
        $service = Service::find($serviceId);
        $duration = $service->duration_minutes ?? 60;

        // Define business hours (9 AM to 5 PM)
        $businessStart = 9;
        $businessEnd = 17;

        // Generate time slots
        $slots = [];
        $currentTime = Carbon::parse($date->format('Y-m-d') . ' ' . $businessStart . ':00:00');
        $endTime = Carbon::parse($date->format('Y-m-d') . ' ' . $businessEnd . ':00:00');

        // Get existing appointments for the date
        $existingAppointments = Appointment::whereDate('requested_datetime', $date)
            ->whereIn('status', ['pending', 'confirmed'])
            ->pluck('requested_datetime');

        while ($currentTime->lessThan($endTime)) {
            $isAvailable = true;

            // Check if this slot conflicts with existing appointments
            foreach ($existingAppointments as $appointmentTime) {
                $appointmentCarbon = Carbon::parse($appointmentTime);
                if ($currentTime->equalTo($appointmentCarbon)) {
                    $isAvailable = false;
                    break;
                }
            }

            // Don't show past slots for today
            if ($date->isToday() && $currentTime->lessThan(Carbon::now())) {
                $isAvailable = false;
            }

            if ($isAvailable) {
                $slots[] = [
                    'time' => $currentTime->format('H:i'),
                    'display' => $currentTime->format('g:i A'),
                    'datetime' => $currentTime->format('Y-m-d H:i:s'),
                ];
            }

            $currentTime->addHour();
        }

        return response()->json([
            'success' => true,
            'data' => $slots,
        ]);
    }

    /**
     * Store a newly created appointment.
     */
    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'service_id' => 'required|exists:services,id',
            'customer_name' => 'required|string|max:255',
            'customer_email' => 'required|email|max:255',
            'customer_phone' => 'required|string|max:20',
            'customer_address' => 'nullable|string',
            'requested_datetime' => 'required|date|after:now',
            'notes' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors(),
            ], 422);
        }

        // Check if the time slot is still available
        $requestedDatetime = Carbon::parse($request->requested_datetime);
        $existingAppointment = Appointment::where('requested_datetime', $requestedDatetime)
            ->whereIn('status', ['pending', 'confirmed'])
            ->exists();

        if ($existingAppointment) {
            return response()->json([
                'success' => false,
                'message' => 'This time slot is no longer available. Please select another time.',
            ], 409);
        }

        // Create the appointment
        $appointment = Appointment::create([
            'service_id' => $request->service_id,
            'customer_name' => $request->customer_name,
            'customer_email' => $request->customer_email,
            'customer_phone' => $request->customer_phone,
            'customer_address' => $request->customer_address,
            'requested_datetime' => $requestedDatetime,
            'status' => 'pending',
            'notes' => $request->notes,
        ]);

        // Load the service relationship
        $appointment->load('service');

        // TODO: Send email notification to business owner
        // TODO: Send confirmation email to customer

        return response()->json([
            'success' => true,
            'message' => 'Appointment booked successfully! We will contact you shortly to confirm.',
            'data' => $appointment,
        ], 201);
    }

    /**
     * Display the specified appointment.
     */
    public function show(string $id): JsonResponse
    {
        $appointment = Appointment::with('service')->find($id);

        if (!$appointment) {
            return response()->json([
                'success' => false,
                'message' => 'Appointment not found',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $appointment,
        ]);
    }
}
