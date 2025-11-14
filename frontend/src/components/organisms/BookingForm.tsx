import React, { useState, useEffect } from 'react';
import { DayPicker } from 'react-day-picker';
import { format, addDays } from 'date-fns';
import 'react-day-picker/dist/style.css';
import Input from '../atoms/Input';
import Button from '../atoms/Button';
import { Service, TimeSlot, Appointment } from '../../types';
import { servicesApi, appointmentsApi } from '../../api/services';

export interface BookingFormProps {
  preselectedServiceId?: number;
  onSuccess?: () => void;
  className?: string;
}

/**
 * BookingForm Organism Component
 *
 * Multi-step booking form with service selection, date/time picker, and customer info.
 */
const BookingForm: React.FC<BookingFormProps> = ({ preselectedServiceId, onSuccess, className = '' }) => {
  const [step, setStep] = useState(1);
  const [services, setServices] = useState<Service[]>([]);
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState<Partial<Appointment>>({
    service_id: preselectedServiceId,
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    customer_address: '',
    requested_datetime: '',
    notes: '',
  });

  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState('');

  useEffect(() => {
    loadServices();
  }, []);

  useEffect(() => {
    if (selectedDate && formData.service_id) {
      loadTimeSlots();
    }
  }, [selectedDate, formData.service_id]);

  const loadServices = async () => {
    try {
      const data = await servicesApi.getAll();
      setServices(data);
    } catch (err) {
      console.error('Failed to load services:', err);
    }
  };

  const loadTimeSlots = async () => {
    if (!selectedDate || !formData.service_id) return;
    setLoading(true);
    try {
      const dateStr = format(selectedDate, 'yyyy-MM-dd');
      const slots = await appointmentsApi.getAvailableSlots(dateStr, formData.service_id);
      setTimeSlots(slots);
    } catch (err) {
      console.error('Failed to load time slots:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const appointment = await appointmentsApi.create(formData as Appointment);
      setSuccess(true);
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to book appointment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className={`bg-green-50 border-2 border-green-500 rounded-lg p-8 text-center ${className}`}>
        <svg className="w-16 h-16 text-green-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 className="text-2xl font-bold text-secondary-900 mb-2">Booking Confirmed!</h3>
        <p className="text-secondary-700">We'll contact you shortly to confirm your appointment.</p>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-lg shadow-lg p-6 ${className}`}>
      <h2 className="text-2xl font-bold text-secondary-900 mb-6">Book an Appointment</h2>

      {/* Step Indicator */}
      <div className="flex items-center justify-center mb-8">
        {[1, 2, 3].map((s) => (
          <React.Fragment key={s}>
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                step >= s ? 'bg-primary-500 text-white' : 'bg-secondary-200 text-secondary-600'
              }`}
            >
              {s}
            </div>
            {s < 3 && <div className={`h-1 w-16 ${step > s ? 'bg-primary-500' : 'bg-secondary-200'}`} />}
          </React.Fragment>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        {/* Step 1: Service Selection */}
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">Select a Service</h3>
            <div className="grid gap-3">
              {services.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, service_id: service.id })}
                  className={`p-4 border-2 rounded-lg text-left transition-all ${
                    formData.service_id === service.id
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-secondary-200 hover:border-primary-300'
                  }`}
                >
                  <h4 className="font-semibold text-secondary-900">{service.title}</h4>
                  <p className="text-sm text-secondary-600 mt-1">{service.short_description}</p>
                  {service.base_price && (
                    <p className="text-primary-600 font-semibold mt-2">Starting at ${service.base_price}</p>
                  )}
                </button>
              ))}
            </div>
            <Button
              variant="primary"
              fullWidth
              disabled={!formData.service_id}
              onClick={() => setStep(2)}
            >
              Continue
            </Button>
          </div>
        )}

        {/* Step 2: Date & Time Selection */}
        {step === 2 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">Select Date & Time</h3>
            <DayPicker
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              disabled={{ before: new Date() }}
              className="mx-auto"
            />
            {selectedDate && timeSlots.length > 0 && (
              <div>
                <h4 className="font-semibold mb-3">Available Times</h4>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot.time}
                      type="button"
                      onClick={() => {
                        setSelectedTime(slot.time);
                        setFormData({ ...formData, requested_datetime: slot.datetime });
                      }}
                      className={`p-2 border-2 rounded text-sm font-medium ${
                        selectedTime === slot.time
                          ? 'border-primary-500 bg-primary-50 text-primary-700'
                          : 'border-secondary-200 hover:border-primary-300'
                      }`}
                    >
                      {slot.display}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className="flex gap-3">
              <Button variant="outline" fullWidth onClick={() => setStep(1)}>
                Back
              </Button>
              <Button
                variant="primary"
                fullWidth
                disabled={!formData.requested_datetime}
                onClick={() => setStep(3)}
              >
                Continue
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Customer Information */}
        {step === 3 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">Your Information</h3>
            <Input
              label="Full Name"
              name="customer_name"
              value={formData.customer_name || ''}
              onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
              required
            />
            <Input
              label="Email"
              type="email"
              name="customer_email"
              value={formData.customer_email || ''}
              onChange={(e) => setFormData({ ...formData, customer_email: e.target.value })}
              required
            />
            <Input
              label="Phone"
              type="tel"
              name="customer_phone"
              value={formData.customer_phone || ''}
              onChange={(e) => setFormData({ ...formData, customer_phone: e.target.value })}
              required
            />
            <Input
              label="Address"
              name="customer_address"
              value={formData.customer_address || ''}
              onChange={(e) => setFormData({ ...formData, customer_address: e.target.value })}
            />
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Additional Notes
              </label>
              <textarea
                name="notes"
                value={formData.notes || ''}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}
            <div className="flex gap-3">
              <Button variant="outline" fullWidth onClick={() => setStep(2)}>
                Back
              </Button>
              <Button type="submit" variant="primary" fullWidth disabled={loading}>
                {loading ? 'Booking...' : 'Confirm Booking'}
              </Button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default BookingForm;
